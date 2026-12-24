import {FormEvent, useEffect, useState} from 'react';
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {buildWhatsAppUrl, getTelHref, SITE_CONFIG} from '../config/siteConfig';

interface BookingSectionProps {
  selectedSafari: string;
  onSafariChange: (value: string) => void;
  prefillMessage?: string;
}

interface BookingFormState {
  name: string;
  phone: string;
  email: string;
  safari: string;
  date: string;
  guests: string;
  message: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Validates Indian mobile numbers.
 * Accepts: 9876543210, 09876543210, +91 98765 43210, 919876543210.
 */
function parseIndianMobile(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  const digits = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;

  if (!/^\d+$/.test(digits)) return null;

  let local = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    local = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    local = digits.slice(1);
  }

  return /^[6-9]\d{9}$/.test(local) ? `+91 ${local.slice(0, 5)} ${local.slice(5)}` : null;
}

export function BookingSection({
  selectedSafari,
  onSafariChange,
  prefillMessage = '',
}: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    email: '',
    safari: selectedSafari || SITE_CONFIG.experiences[0].title,
    date: '',
    guests: '2',
    message: prefillMessage,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppOpened, setWhatsAppOpened] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (selectedSafari) {
      setForm((prev) => ({...prev, safari: selectedSafari}));
      setSubmitted(false);
      setWhatsAppOpened(false);
    }
  }, [selectedSafari]);

  useEffect(() => {
    if (prefillMessage) {
      setForm((prev) => ({...prev, message: prefillMessage}));
      setSubmitted(false);
      setWhatsAppOpened(false);
    }
  }, [prefillMessage]);

  const validate = (data: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter your 10-digit Indian mobile number.';
    } else if (!parseIndianMobile(data.phone)) {
      nextErrors.phone =
        'Enter a valid Indian mobile number starting with 6–9 (e.g., 98765 43210 or +91 98765 43210).';
    }

    if (data.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave this blank.';
      }
    }

    if (!data.safari.trim()) {
      nextErrors.safari = 'Please select a safari package.';
    }

    if (!data.date) {
      nextErrors.date = 'Please select a preferred travel date.';
    } else if (data.date < getTodayIsoDate()) {
      nextErrors.date = 'Please choose today or a future travel date.';
    }

    const guestCount = Number(data.guests);
    if (
      !data.guests.trim() ||
      Number.isNaN(guestCount) ||
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > 60
    ) {
      nextErrors.guests = 'Enter a whole number between 1 and 60 visitors.';
    }

    return nextErrors;
  };

  const buildSummaryText = () => {
    const formattedPhone = parseIndianMobile(form.phone) ?? form.phone.trim();
    const matchedSafari = SITE_CONFIG.experiences.find(
      (exp) => exp.title === form.safari
    );
    const lines = [
      `Hello ${SITE_CONFIG.brand.fullName},`,
      '',
      'I would like to enquire about booking a boat safari:',
      `• Name: ${form.name.trim()}`,
      `• Mobile: ${formattedPhone}`,
      form.email.trim() ? `• Email: ${form.email.trim()}` : null,
      `• Safari Package: ${form.safari}`,
      matchedSafari ? `• Duration: ${matchedSafari.duration}` : null,
      `• Preferred Date: ${form.date}`,
      `• Number of Visitors: ${form.guests}`,
      form.message.trim() ? `• Message: ${form.message.trim()}` : null,
      '',
      'Please share availability and pricing. Thank you!',
    ];

    return lines.filter((line) => line !== null).join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      setWhatsAppOpened(false);
      return;
    }

    setSubmitted(true);
    setWhatsAppOpened(false);
    setCopyStatus('idle');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('failed');
      setTimeout(() => setCopyStatus('idle'), 3500);
    }
  };

  const updateField = <K extends keyof BookingFormState>(
    field: K,
    value: BookingFormState[K]
  ) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (field === 'safari') {
      onSafariChange(value);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const copy = {...prev};
        delete copy[field];
        return copy;
      });
    }
    if (submitted) {
      setSubmitted(false);
      setWhatsAppOpened(false);
    }
  };

  const directWhatsAppHref = buildWhatsAppUrl(
    submitted
      ? buildSummaryText()
      : `Hello ${SITE_CONFIG.brand.fullName}, I would like to enquire about booking a boat safari.`
  );

  const inputBase =
    'w-full min-w-0 max-w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm text-[#082032] bg-white border rounded-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#0E7490] focus:border-[#0E7490]';

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="bg-[#F4F7FA] py-20 sm:py-24 lg:py-28 scroll-mt-16 border-t border-slate-200/80"
    >
      <div id="contact" className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: official WhatsApp & phone + placeholder contact details */}
          <div className="lg:col-span-5 min-w-0">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-3">
              Booking &amp; Contact
            </p>
            <h2
              id="booking-heading"
              className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
              style={{fontSize: 'clamp(1.9rem, 3.1vw, 2.55rem)'}}
            >
              Plan your day on the water.
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed max-w-[46ch]">
              Send your preferred safari package, travel date, and number of visitors.
              Bookings and pricing are confirmed directly with our team on WhatsApp—no
              online payment is collected on this website.
            </p>

            {/* Contact info */}
            <dl className="mt-9 space-y-5 border-t border-slate-200 pt-7 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#0E7490] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-medium text-slate-500">Boarding Point</dt>
                  <dd className="mt-0.5 font-medium text-[#082032]">
                    {SITE_CONFIG.contact.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#0E7490] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#082032] tabular-nums">
                    <a
                      href={getTelHref()}
                      className="hover:text-[#0E7490] transition-colors"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 min-w-0">
                <Mail className="w-4 h-4 text-[#0E7490] mt-1 shrink-0" />
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-slate-500">Email</dt>
                  <dd className="mt-0.5 font-medium text-[#082032] break-all sm:break-words">
                    {SITE_CONFIG.contact.email}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#0E7490] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs font-medium text-slate-500">Operating Hours</dt>
                  <dd className="mt-0.5 font-medium text-[#082032]">
                    {SITE_CONFIG.contact.operatingHours}
                  </dd>
                  <dd className="mt-0.5 text-xs text-slate-500">
                    {SITE_CONFIG.contact.seasonNote}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 pt-7 border-t border-slate-200">
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-4 sm:px-6 py-3.5 bg-[#082032] hover:bg-[#0E7490] active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all duration-200 text-center leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})</span>
              </a>
            </div>
          </div>

          {/* Right column: Validated booking enquiry form */}
          <div className="lg:col-span-7 min-w-0 bg-white border border-slate-200/90 rounded-sm p-5 sm:p-8 lg:p-10">
            <h3 className="font-display text-2xl font-semibold text-[#082032] tracking-tight">
              Booking Enquiry Form
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Fields marked with <span className="text-[#B45309]">*</span> are required.
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 border border-[#0E7490]/30 bg-[#F0F9FB] rounded-sm p-6 animate-lightbox"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0E7490] text-white shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-xl font-semibold text-[#082032]">
                      {whatsAppOpened
                        ? 'WhatsApp Conversation Opened'
                        : 'Enquiry Ready to Send on WhatsApp'}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                      Thank you, <span className="font-semibold">{form.name.trim()}</span>.
                      Your enquiry for <span className="font-semibold">{form.safari}</span>{' '}
                      on <span className="font-semibold tabular-nums">{form.date}</span> (
                      {form.guests}{' '}
                      {Number(form.guests) === 1 ? 'visitor' : 'visitors'}) is ready.{' '}
                      {whatsAppOpened ? (
                        <>
                          Please send the pre-filled message inside WhatsApp.{' '}
                          <span className="font-semibold text-[#082032]">
                            Your booking is not confirmed until our team replies with
                            availability.
                          </span>
                        </>
                      ) : (
                        <>
                          Click below to open WhatsApp with your pre-filled details. Your
                          booking is confirmed only after our team replies on WhatsApp.
                        </>
                      )}
                    </p>

                    <div className="mt-4 rounded-sm border border-slate-200 bg-white p-3.5 text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                      {buildSummaryText()}
                    </div>

                    <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(buildSummaryText())}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setWhatsAppOpened(true)}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {whatsAppOpened ? 'Re-open WhatsApp' : 'Send Enquiry on WhatsApp'}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 border border-slate-300 bg-white hover:bg-slate-50 active:scale-[0.985] text-[#082032] text-sm font-semibold rounded-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copyStatus === 'copied' ? (
                          <>
                            <Check className="w-4 h-4 text-[#0E7490]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Details</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setWhatsAppOpened(false);
                        }}
                        className="min-h-[44px] px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-[#082032] underline underline-offset-4 cursor-pointer text-center"
                      >
                        Edit Enquiry
                      </button>
                    </div>

                    {copyStatus === 'failed' && (
                      <p className="mt-2.5 text-xs font-medium text-[#B91C1C]">
                        Could not copy automatically. Please select and copy the summary
                        above or open WhatsApp directly.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Customer Name <span className="text-[#B45309]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`${inputBase} ${
                        errors.name ? 'border-[#B91C1C]' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Mobile Number (India) <span className="text-[#B45309]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`${inputBase} tabular-nums ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-safari"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Selected Safari Package <span className="text-[#B45309]">*</span>
                    </label>
                    <select
                      id="booking-safari"
                      name="safari"
                      required
                      value={form.safari}
                      onChange={(e) => updateField('safari', e.target.value)}
                      aria-invalid={Boolean(errors.safari)}
                      aria-describedby={errors.safari ? 'error-safari' : undefined}
                      className={`${inputBase} ${
                        errors.safari ? 'border-[#B91C1C]' : 'border-slate-300'
                      }`}
                    >
                      {SITE_CONFIG.experiences.map((exp) => (
                        <option key={exp.id} value={exp.title}>
                          {exp.title} ({exp.duration})
                        </option>
                      ))}
                      <option value="Custom Private Charter / Group Trip">
                        Custom Private Charter / Group Trip
                      </option>
                    </select>
                    {errors.safari && (
                      <p id="error-safari" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.safari}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address{' '}
                      <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`${inputBase} ${
                        errors.email ? 'border-[#B91C1C]' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Preferred Travel Date <span className="text-[#B45309]">*</span>
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={getTodayIsoDate()}
                      required
                      value={form.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'error-date' : undefined}
                      className={`${inputBase} tabular-nums ${
                        errors.date ? 'border-[#B91C1C]' : 'border-slate-300'
                      }`}
                    />
                    {errors.date && (
                      <p id="error-date" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-guests"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Number of Visitors <span className="text-[#B45309]">*</span>
                    </label>
                    <input
                      id="booking-guests"
                      name="guests"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={60}
                      step={1}
                      required
                      value={form.guests}
                      onChange={(e) => updateField('guests', e.target.value)}
                      aria-invalid={Boolean(errors.guests)}
                      aria-describedby={errors.guests ? 'error-guests' : undefined}
                      className={`${inputBase} tabular-nums ${
                        errors.guests ? 'border-[#B91C1C]' : 'border-slate-300'
                      }`}
                    />
                    {errors.guests && (
                      <p id="error-guests" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Additional Message{' '}
                    <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share preferred timing (morning / sunset), children or senior guests, or water activity requests..."
                    className={`${inputBase} border-slate-300 resize-y`}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[48px] w-full sm:w-auto px-6 sm:px-7 py-3.5 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>Continue to WhatsApp Enquiry</span>
                  </button>
                  <p className="text-xs text-slate-500 text-center sm:text-right">
                    Routes to {SITE_CONFIG.contact.whatsappDisplay}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

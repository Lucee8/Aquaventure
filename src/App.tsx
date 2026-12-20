import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {AboutSection} from './components/AboutSection';
import {BookingSection} from './components/BookingSection';
import {DestinationsSection} from './components/DestinationsSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ReviewsSection} from './components/ReviewsSection';
import {SafarisSection} from './components/SafarisSection';
import {ScrollReveal} from './components/ScrollReveal';
import {WhyChooseSection} from './components/WhyChooseSection';
import {buildWhatsAppUrl, SITE_CONFIG} from './config/siteConfig';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}

export default function App() {
  const [selectedSafari, setSelectedSafari] = useState<string>(
    SITE_CONFIG.experiences[0].title
  );
  const [prefillMessage, setPrefillMessage] = useState<string>('');

  const handleBookClick = () => {
    scrollToSection('booking');
  };

  const handleExploreClick = () => {
    scrollToSection('safaris');
  };

  const handleEnquireSafari = (safariTitle: string) => {
    setSelectedSafari(safariTitle);
    scrollToSection('booking');
  };

  const handleSelectDestinationBooking = (destinationName: string) => {
    setSelectedSafari('Custom Private Charter / Group Trip');
    setPrefillMessage(`Interested in visiting ${destinationName}.`);
    scrollToSection('booking');
  };

  const floatWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brand.fullName}, I would like to enquire about a boat safari.`
  );

  return (
    <div className="min-h-screen bg-white text-[#0B2235] flex flex-col">
      <Navbar onBookClick={handleBookClick} />

      <main className="flex-1">
        <Hero onExploreClick={handleExploreClick} onBookClick={handleBookClick} />

        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>

        <ScrollReveal>
          <SafarisSection onEnquireSafari={handleEnquireSafari} />
        </ScrollReveal>

        <ScrollReveal>
          <DestinationsSection
            onSelectDestinationBooking={handleSelectDestinationBooking}
          />
        </ScrollReveal>

        <ScrollReveal>
          <GallerySection />
        </ScrollReveal>

        <ScrollReveal>
          <WhyChooseSection />
        </ScrollReveal>

        <ScrollReveal>
          <ReviewsSection />
        </ScrollReveal>

        <ScrollReveal>
          <BookingSection
            selectedSafari={selectedSafari}
            onSafariChange={setSelectedSafari}
            prefillMessage={prefillMessage}
          />
        </ScrollReveal>
      </main>

      <Footer />

      {/* Compact WhatsApp enquiry button (keeps mobile sticky chrome under 15% height) */}
      <a
        href={floatWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire with ${SITE_CONFIG.brand.fullName} on WhatsApp`}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.95] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}

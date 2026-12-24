import {ExternalLink, MapPin} from 'lucide-react';

interface GoogleMapsEmbedProps {
  embedUrl: string;
  listingUrl: string;
  locationLabel: string;
}

export function GoogleMapsEmbed({
  embedUrl,
  listingUrl,
  locationLabel,
}: GoogleMapsEmbedProps) {
  return (
    <div className="mt-8 sm:mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3.5">
        <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-700">
          <MapPin className="w-4 h-4 text-[#0E7490] shrink-0" aria-hidden="true" />
          <span>{locationLabel}</span>
        </p>

        <a
          href={listingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0E7490] hover:text-[#0B5D73] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-slate-200/90 bg-gradient-to-br from-[#EAF4F7] via-[#F4F8FA] to-[#E3F0F4]">
        <iframe
          src={embedUrl}
          title={`Google Maps listing for ${locationLabel}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block w-full h-[240px] sm:h-[280px] lg:h-[300px] border-0"
        />
      </div>
    </div>
  );
}

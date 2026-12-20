export interface SafariExperience {
  id: string;
  index: string;
  title: string;
  route: string;
  category: string;
  duration: string;
  groupNote: string;
  priceLabel: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface DestinationStop {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  bestTime: string;
  routeType: string;
  summary: string;
  highlights: string[];
  hasWaterActivities?: boolean;
  waterActivities?: string[];
  image: string;
  imageAlt: string;
}

export type GalleryCategory =
  | 'Boat Safaris'
  | 'Water Activities'
  | 'Coast & Islands'
  | 'Sunsets & Wildlife';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
  caption: string;
}

export interface WhyChoosePillar {
  index: string;
  title: string;
  description: string;
}

export interface SampleReview {
  id: string;
  quote: string;
  authorLabel: string;
  tripType: string;
  rating: number;
}

/**
 * Centralized editable configuration for Aquaventure Boat Safaris.
 * Replace placeholder values below with your actual contact details,
 * harbor address, operating hours, WhatsApp number, package pricing,
 * durations, and verified guest reviews before publishing.
 */
export const SITE_CONFIG = {
  brand: {
    wordmark: 'Aquaventure Boat Safaris',
    fullName: 'Aquaventure Boat Safaris',
    tagline: "Discover the Magic of Konkan's Coastline.",
    heroSubtitle:
      'Experience unforgettable boat safaris, scenic coastal destinations, dolphin sightings and exciting water adventures.',
    footerSummary:
      'Guided coastal boat safaris, calm backwater cruises, and memorable island outings operated with care and attention to guest safety.',
    copyrightYear: 2026,
  },

  /**
   * Official centralized business WhatsApp & phone configuration.
   * whatsappNumber must contain digits only with country code (no + or spaces).
   */
  contact: {
    whatsappNumber: '919765653837',
    whatsappDisplay: '+91 97656 53837',
    phoneDisplay: '+91 97656 53837',
    email: '[bookings@your-domain.com]',
    address: '[Your Harbor, Jetty Name & Coastal Town, Region]',
    operatingHours: '[Daily Operating Hours, e.g., Morning to Sunset]',
    seasonNote: '[Replace with Local Boating Season Info]',
    isPlaceholderNumber: false,
  },

  social: [
    {label: 'Instagram', href: '#contact', handle: '[@your_instagram]'},
    {label: 'Facebook', href: '#contact', handle: '[Your Facebook Page]'},
    {label: 'YouTube', href: '#contact', handle: '[Your YouTube Channel]'},
  ],

  navLinks: [
    {label: 'About', href: '#about'},
    {label: 'Safaris', href: '#safaris'},
    {label: 'Destinations', href: '#destinations'},
    {label: 'Gallery', href: '#gallery'},
    {label: 'Reviews', href: '#reviews'},
  ],

  media: {
    logo: {
      src: 'https://imglink.cc/cdn/qru1K_js1I.png',
      alt: 'Aquaventure Boating Devbag logo',
    },
    hero: {
      src: '/src/assets/images/hero_devbag_gold_teal_1797791841270.jpg',
      alt: 'Sleek white and deep navy coastal touring boat cruising across turquoise-teal Arabian Sea waves near a palm-fringed Devbag headland at golden sunrise with seabirds overhead',
    },
    about: {
      src: '/src/assets/images/about_shaded_boat_1797675999827.jpg',
      alt: 'Shaded wooden sightseeing boat moored on calm emerald estuary water with safety life jackets stowed aboard',
    },
  },

  about: {
    heading: 'Authentic Konkan coastal boating guided with care and safety.',
    paragraphs: [
      'Aquaventure Boat Safaris brings together local coastal boating traditions and unhurried scenic sightseeing along the Konkan shoreline. From calm estuarine stretches to open Arabian Sea views, every outing is shaped around comfort and clear coastal horizons.',
      'Designed to welcome families, couples, and small groups alike, every voyage operates with safety-first precautions, well-fitted life jackets, and an experienced, licensed boat driver supported by local crew familiar with tides and sea conditions.',
    ],
    pillars: [
      {
        label: 'Konkan Coastal Experiences',
        value: 'Scenic local routes & unhurried sightseeing',
      },
      {
        label: 'Family-Friendly Boating',
        value: 'Sun-canopy shaded seating for all ages',
      },
      {
        label: 'Safety-First Operations',
        value: 'Life jackets, sea checks & pre-boarding guidance',
      },
      {
        label: 'Licensed Driver & Local Crew',
        value: 'Experienced local handling on every trip',
      },
    ],
  },

  /**
   * Editable safari packages.
   * Keep priceLabel as "Contact for Pricing" until verified rates are confirmed.
   */
  experiences: [
    {
      id: 'coastal-backwater-safari',
      index: '01',
      title: 'Konkan Scenic Boat Safari',
      route: 'Sangam · Nivti · Coastal Backwaters',
      category: 'Coastal Sightseeing',
      duration: '[Editable Duration]',
      groupNote: 'Families & Groups',
      priceLabel: 'Contact for Pricing',
      description:
        'A relaxed coastal boat safari pairing calm estuary waters with wide shoreline views, palm-lined headlands, and comfortable shaded deck seating.',
      highlights: [
        'Shaded family-friendly vessel',
        'Life jackets provided onboard',
        'Direct WhatsApp scheduling',
      ],
      image: '/src/assets/images/konkan_hero_safari_boat_1797781514929.jpg',
      imageAlt: 'Shaded Indian Konkan boat safari carrying families in life jackets along a palm-lined coastline',
      featured: true,
    },
    {
      id: 'dolphin-sunrise-cruise',
      index: '02',
      title: 'Morning Dolphin Sighting Cruise',
      route: 'Dolphin Point · Open Shoreline',
      category: 'Coastal Wildlife',
      duration: '[Editable Duration]',
      groupNote: 'Nature Lovers',
      priceLabel: 'Contact for Pricing',
      description:
        'Set out during calm morning sea windows for scenic sunrise light and respectful dolphin watching. Wildlife sightings depend on natural sea conditions.',
      highlights: [
        'Calm morning departure window',
        'Responsible viewing distance',
        'Scenic open-sea horizon',
      ],
      image: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      imageAlt: 'Two dolphins leaping gently across sunlit ocean waves at sunrise',
    },
    {
      id: 'moreshwar-island-adventure',
      index: '03',
      title: 'Moreshwar Island & Water Activities',
      route: 'Moreshwar Island · Shallow Lagoon',
      category: 'Island & Activities',
      duration: '[Editable Duration]',
      groupNote: 'Families & Adventure Seekers',
      priceLabel: 'Contact for Pricing',
      description:
        'Combine a scenic boat ride to Moreshwar Island with optional guided water activities along shallow coastal waters, subject to tides and sea conditions.',
      highlights: [
        'Scenic island anchorage',
        'Guided water activity options',
        'Safety gear & crew supervision',
      ],
      image: '/src/assets/images/konkan_moreshwar_activities_1797782785728.jpg',
      imageAlt: 'Guests wearing orange life jackets enjoying guided banana boat water activities off a palm-lined Konkan island',
    },
    {
      id: 'lighthouse-sunset-voyage',
      index: '04',
      title: 'Lighthouse & Sunset Confluence Trip',
      route: 'Lighthouse · Sangam Point',
      category: 'Scenic & Sunset',
      duration: '[Editable Duration]',
      groupNote: 'Couples & Photographers',
      priceLabel: 'Contact for Pricing',
      description:
        'Take in coastal cliff views toward the lighthouse headland before gliding gently past Sangam as evening light reflects across the water.',
      highlights: [
        'Coastal headland views',
        'Calm golden-hour atmosphere',
        'Private group enquiries welcome',
      ],
      image: '/src/assets/images/konkan_sangam_sunset_1797781517582.jpg',
      imageAlt: 'Wooden safari boat gliding where a palm-fringed Konkan river meets the Arabian Sea at sunset',
    },
  ] as SafariExperience[],

  destinations: [
    {
      id: 'sangam',
      index: '01',
      name: 'Sangam',
      subtitle: 'River-to-Sea Confluence',
      bestTime: 'Late Afternoon & Sunset',
      routeType: 'Estuary & Coast',
      summary:
        'Where calm river waters meet the open Arabian Sea—offering shifting reflections, sweeping views, and serene golden-hour scenery from the boat deck.',
      highlights: [
        'Panoramic confluence viewpoints',
        'Gentle estuarine cruising waters',
        'Popular stop for coastal photography',
      ],
      image: '/src/assets/images/konkan_sangam_sunset_1797781517582.jpg',
      imageAlt: 'Konkan river estuary meeting the Arabian Sea at golden sunset with palm-fringed shoreline and wooden safari boat',
    },
    {
      id: 'nivti',
      index: '02',
      name: 'Nivti',
      subtitle: 'Scenic Beach & Coastal Headland',
      bestTime: 'Morning to Late Afternoon',
      routeType: 'Shoreline Stretch',
      summary:
        'A peaceful curved sandy shoreline framed by green headlands and rolling coastal waters—ideal for relaxed boat viewing and taking in the open coast.',
      highlights: [
        'Sweeping palm-fringed coastline',
        'Calm morning light over the water',
        'Scenic headland silhouette',
      ],
      image: '/src/assets/images/konkan_nivti_beach_1797782786168.jpg',
      imageAlt: 'Wide curved golden sandy Konkan beach with palm-lined headland and emerald-blue Arabian Sea waves',
    },
    {
      id: 'dolphin',
      index: '03',
      name: 'Dolphin',
      subtitle: 'Morning Sighting Stretch',
      bestTime: 'Early Morning',
      routeType: 'Open Coastal Route',
      summary:
        'Head out along calm morning sea waters for an opportunity to spot dolphins in their natural coastal habitat. Sightings depend on weather and sea conditions.',
      highlights: [
        'Scheduled around calm morning tides',
        'Respectful wildlife viewing pace',
        'Refreshing open-sea breeze',
      ],
      image: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      imageAlt: 'Two dolphins leaping gently across sunlit morning ocean waves',
    },
    {
      id: 'lighthouse',
      index: '04',
      name: 'Lighthouse',
      subtitle: 'Coastal Cliff Viewpoint',
      bestTime: 'Clear Morning & Daylight',
      routeType: 'Headland Sightseeing',
      summary:
        'Cruise past dramatic green coastal cliffs topped by a classic shoreline lighthouse overlooking the Arabian Sea—offering memorable sea-level views.',
      highlights: [
        'Iconic cliffside coastal landmark',
        'Clear sightlines from shaded deck',
        'Striking coastal rock formations',
      ],
      image: '/src/assets/images/konkan_coastal_lighthouse_1797782785716.jpg',
      imageAlt: 'Classic red and white coastal lighthouse perched on a green Konkan laterite sea cliff above turquoise water',
    },
    {
      id: 'moreshwar-island',
      index: '05',
      name: 'Moreshwar Island',
      subtitle: 'Island Escape & Water Activities',
      bestTime: 'Morning & Mid-Day',
      routeType: 'Island & Activity Zone',
      summary:
        'A lively highlight of the coastal trip combining calm shallow island waters with optional guided water activities. Specific activity availability depends on daily sea and tide conditions.',
      highlights: [
        'Shallow turquoise coastal anchorage',
        'Family-friendly island atmosphere',
        'Optional activities arranged on enquiry',
      ],
      hasWaterActivities: true,
      waterActivities: [
        'Banana Boat Ride',
        'Jet Ski Ride',
        'Bumper Ride',
        'Guided Shore Activities',
      ],
      image: '/src/assets/images/konkan_moreshwar_activities_1797782785728.jpg',
      imageAlt: 'Indian families in life jackets enjoying guided banana boat water sports off the turquoise shore of Moreshwar Island',
    },
  ] as DestinationStop[],

  gallery: [
    {
      id: 'gal-1',
      src: '/src/assets/images/konkan_hero_safari_boat_1797781514929.jpg',
      alt: 'Shaded Konkan family boat safari cruising across emerald Arabian Sea waters',
      title: 'Konkan Coastal Safari',
      category: 'Boat Safaris',
      caption: 'Morning departure carrying families in life jackets past palm-lined Konkan headlands.',
    },
    {
      id: 'gal-2',
      src: '/src/assets/images/about_shaded_boat_1797675999827.jpg',
      alt: 'Shaded wooden sightseeing boat with neatly arranged life jackets at calm pier',
      title: 'Shaded Family Vessel',
      category: 'Boat Safaris',
      caption: 'Canopy-shaded seating and accessible safety gear prepared for calm estuary trips.',
    },
    {
      id: 'gal-3',
      src: '/src/assets/images/konkan_moreshwar_activities_1797782785728.jpg',
      alt: 'Guests wearing orange life jackets enjoying guided banana boat ride near Moreshwar Island',
      title: 'Moreshwar Island Water Activities',
      category: 'Water Activities',
      caption: 'Guided banana boat and water sports fun in shallow coastal waters with safety vests.',
    },
    {
      id: 'gal-4',
      src: '/src/assets/images/konkan_island_sandbank_1797781517365.jpg',
      alt: 'Traditional shaded Konkan passenger boats resting in a shallow turquoise sandbank bay',
      title: 'Shallow Lagoon Anchorage',
      category: 'Water Activities',
      caption: 'Peaceful Konkan sandbanks bordered by bright aquamarine Arabian Sea water.',
    },
    {
      id: 'gal-5',
      src: '/src/assets/images/konkan_nivti_beach_1797782786168.jpg',
      alt: 'Wide curved golden sandy beach and lush headland at Nivti along the Konkan coast',
      title: 'Nivti Shoreline',
      category: 'Coast & Islands',
      caption: 'Sweeping palm-lined sandy bay curving toward forested coastal cliffs.',
    },
    {
      id: 'gal-6',
      src: '/src/assets/images/konkan_coastal_lighthouse_1797782785716.jpg',
      alt: 'Coastal lighthouse standing above a green laterite cliff overlooking the Arabian Sea',
      title: 'Lighthouse Cliff View',
      category: 'Coast & Islands',
      caption: 'Classic coastal lighthouse seen above rocky cliffs and swaying palms.',
    },
    {
      id: 'gal-7',
      src: '/src/assets/images/safari_mangrove_backwater_1797675999465.jpg',
      alt: 'Mirror-smooth green backwater surrounded by coastal mangrove forests',
      title: 'Emerald Mangrove Corridor',
      category: 'Coast & Islands',
      caption: 'Sheltered backwater stretches offering stillness and dappled morning light.',
    },
    {
      id: 'gal-8',
      src: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      alt: 'Two coastal dolphins leaping over calm sunlit swells at daybreak',
      title: 'Morning Dolphin Sighting',
      category: 'Sunsets & Wildlife',
      caption: 'Wild coastal dolphins gliding through golden sunrise swells on calm mornings.',
    },
    {
      id: 'gal-9',
      src: '/src/assets/images/konkan_sangam_sunset_1797781517582.jpg',
      alt: 'Wooden safari boat gliding where a palm-fringed Konkan river meets the Arabian Sea at sunset',
      title: 'Sangam Sunset Confluence',
      category: 'Sunsets & Wildlife',
      caption: 'Warm evening skies reflected across the river mouth meeting the Arabian Sea.',
    },
  ] as GalleryPhoto[],

  whyChooseUs: [
    {
      index: '01',
      title: 'Safety First',
      description:
        'Well-fitted life jackets, calm weather checks before departure, and clear pre-boarding guidance so every passenger steps aboard with confidence.',
    },
    {
      index: '02',
      title: 'Experienced Crew',
      description:
        'Local boat handlers familiar with coastal currents, tides, sheltered channels, and scenic anchor points along your operating route.',
    },
    {
      index: '03',
      title: 'Memorable Experiences',
      description:
        'Thoughtfully paced itineraries that leave generous time for views, quiet moments on the water, and candid coastal photography.',
    },
    {
      index: '04',
      title: 'Attentive Service',
      description:
        'Straightforward communication from initial enquiry to boarding time—helping families and groups plan smoothly without guesswork.',
    },
    {
      index: '05',
      title: 'Comfortable Boating',
      description:
        'Clean, canopy-shaded deck layouts designed to soften direct sun while preserving clear panoramic sightlines around the vessel.',
    },
  ] as WhyChoosePillar[],

  sampleReviews: [
    {
      id: 'rev-1',
      quote:
        'Sample review placeholder: Insert a genuine guest comment here describing the comfort of the boat, friendliness of the crew, and overall coastal sightseeing experience.',
      authorLabel: '[Guest Name — Sample Placeholder]',
      tripType: 'Konkan Scenic Boat Safari',
      rating: 5,
    },
    {
      id: 'rev-2',
      quote:
        'Sample review placeholder: Replace this text with verified feedback from a family or small group who enjoyed the dolphin cruise or Moreshwar Island water activities.',
      authorLabel: '[Family Traveler — Sample Placeholder]',
      tripType: 'Moreshwar Island & Water Activities',
      rating: 5,
    },
    {
      id: 'rev-3',
      quote:
        'Sample review placeholder: Highlight an authentic quote about boarding ease, safety reassurance, and favorite sunset views shared at Sangam or Lighthouse.',
      authorLabel: '[Group Guest — Sample Placeholder]',
      tripType: 'Lighthouse & Sunset Confluence Trip',
      rating: 5,
    },
  ] as SampleReview[],
} as const;

export function getSanitizedPhoneDigits(): string {
  const raw = SITE_CONFIG.contact?.whatsappNumber ?? '';
  const digits = String(raw).replace(/\D/g, '');
  return digits.length >= 10 && !/^0+$/.test(digits) ? digits : '';
}

export function getTelHref(): string {
  const digits = getSanitizedPhoneDigits();
  return digits ? `tel:+${digits}` : '#contact';
}

export function buildWhatsAppUrl(message: string): string {
  const digits = getSanitizedPhoneDigits();
  const safeMessage = typeof message === 'string' ? message.trim() : '';
  const encoded = encodeURIComponent(safeMessage);

  if (!digits) {
    return encoded ? `https://wa.me/?text=${encoded}` : 'https://wa.me/';
  }

  return encoded
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/${digits}`;
}

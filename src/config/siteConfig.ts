export interface SafariExperience {
  id: string;
  index: string;
  title: string;
  duration: string;
  priceLabel: string;
  description: string;
  specialFeature: string;
  routePoints: string[];
  image: string;
  imageAlt: string;
  isFlagship?: boolean;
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

export type GalleryCategory = 'Boating' | 'Nature' | 'Water Activities';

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

export interface GoogleReviewsConfig {
  eyebrow: string;
  heading: string;
  subtitle: string;
  readReviewsUrl: string;
  writeReviewUrl: string;
  mapsEmbedUrl: string;
  locationLabel: string;
}

/**
 * Centralized editable configuration for Aquaventure Boat Safaris.
 * Replace placeholder values below with your actual contact details,
 * harbor address, operating hours, WhatsApp number, package pricing,
 * and durations before publishing.
 */
export const SITE_CONFIG = {
  brand: {
    wordmark: 'Aquaventure Boat Safaris',
    fullName: 'Aquaventure Boat Safaris',
    tagline: "Discover the Magic of Konkan's Coastline.",
    heroSubtitle:
      'Explore beautiful beaches, peaceful backwaters and unforgettable boating adventures with Aquaventure.',
    footerSummary:
      'Guided coastal boat safaris, calm backwater cruises, and island adventures in Devbag, Konkan.',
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
    {label: 'Safaris', href: '#safaris'},
    {label: 'Destinations', href: '#destinations'},
    {label: 'Gallery', href: '#gallery'},
    {label: 'Why Us', href: '#why-us'},
    {label: 'Reviews', href: '#reviews'},
  ],

  media: {
    logo: {
      src: 'https://plain-apac-prod-public.komododecks.com/202612/24/1Td0KhO8Y2VIOBfCrUEc/image.png',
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
    eyebrow: 'About Aquaventure Boat Safaris',
    heading: 'Experience the Beauty of Konkan with Us.',
    summary:
      'Discover beautiful islands, peaceful backwaters, scenic beaches and coastal landmarks with our local boating experiences at Devbag.',
    highlights: [
      {
        id: 'safety-first',
        title: 'Safety First',
        description: 'Safety precautions and life jackets.',
      },
      {
        id: 'local-experience',
        title: 'Local Experience',
        description: 'Experienced local boat crew.',
      },
      {
        id: 'family-friendly',
        title: 'Family Friendly',
        description: 'Comfortable coastal boating.',
      },
      {
        id: 'scenic-routes',
        title: 'Scenic Routes',
        description: 'Explore the beauty of Konkan.',
      },
    ],
    // Preserved longer copy for reference or future detailed About page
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
   * Official Aquaventure Boat Safaris packages.
   * Keep priceLabel as "Contact for Pricing" until verified rates are confirmed.
   */
  experiences: [
    {
      id: 'backwater-safari',
      index: '01',
      title: 'Backwater Safari',
      duration: '45 Minutes',
      priceLabel: 'Contact for Pricing',
      description:
        'A calm coastal and estuary boat safari passing Tsunami Island, Mangroves, Mini Kerala, Bhogve Beach, Crocodile Shape Mountain, Devbag Sangam, and Seagulls Birds Island.',
      specialFeature: 'Unlimited Hold at Tsunami Island',
      routePoints: [
        'Tsunami Island',
        'Mangroves',
        'Mini Kerala',
        'Bhogve Beach',
        'Crocodile Shape Mountain',
        'Devbag Sangam',
        'Seagulls Birds Island',
      ],
      image: '/src/assets/images/safari_mangrove_backwater_1797675999465.jpg',
      imageAlt: 'Calm emerald mangrove backwater channel with boats gliding under coastal palms',
    },
    {
      id: 'dolphin-safari',
      index: '02',
      title: 'Dolphin Safari',
      duration: '1 Hour – 1 Hour 20 Minutes',
      priceLabel: 'Contact for Pricing',
      description:
        'Covers all seven backwater and estuary sightseeing points before continuing along Devbag Beach toward Dolphin Point for scenic open-sea viewing.',
      specialFeature: 'Unlimited Hold at Tsunami Island',
      routePoints: [
        'Tsunami Island',
        'Mangroves',
        'Mini Kerala',
        'Bhogve Beach',
        'Crocodile Shape Mountain',
        'Devbag Sangam',
        'Seagulls Birds Island',
        'Devbag Beach',
        'Dolphin Point',
      ],
      image: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      imageAlt: 'Two coastal dolphins leaping gently across sunlit morning ocean waves',
    },
    {
      id: 'nivti-golden-rock-safari',
      index: '03',
      title: 'Nivti / Golden Rock Safari',
      duration: '1 Hour 30 Minutes – 1 Hour 50 Minutes',
      priceLabel: 'Contact for Pricing',
      description:
        'Extends the backwater and dolphin route southward past Sargerao Rock, Fort Nivti, and Golden Rock to take in sweeping shoreline views at Nivti Beach.',
      specialFeature: 'Unlimited Hold at Tsunami Island',
      routePoints: [
        'Tsunami Island',
        'Mangroves',
        'Mini Kerala',
        'Bhogve Beach',
        'Crocodile Shape Mountain',
        'Devbag Sangam',
        'Seagulls Birds Island',
        'Devbag Beach',
        'Dolphin Point',
        'Sargerao Rock',
        'Fort Nivti',
        'Golden Rock',
        'Nivti Beach',
      ],
      image: '/src/assets/images/konkan_nivti_beach_1797782786168.jpg',
      imageAlt: 'Wide curved golden sandy shoreline and lush headland at Nivti along the Konkan coast',
    },
    {
      id: 'nivti-lighthouse-safari',
      index: '04',
      title: 'Nivti Lighthouse Safari',
      duration: '2 Hours 30 Minutes – 3 Hours',
      priceLabel: 'Contact for Pricing',
      description:
        'Journey beyond Devbag Beach and Dolphin Point to coastal landmarks including the British-Time Old Lighthouse, Portuguese-Time New Lighthouse, Bali Point, Matarichi Chul, Turtle Shape Rock, and Birds Cave.',
      specialFeature: 'Unlimited Hold at Tsunami Island',
      routePoints: [
        'Tsunami Island',
        'Mangroves',
        'Mini Kerala',
        'Bhogve Beach',
        'Crocodile Shape Mountain',
        'Devbag Sangam',
        'Seagulls Birds Island',
        'Devbag Beach',
        'Dolphin Point',
        'British-Time Old Lighthouse',
        'Portuguese-Time New Lighthouse',
        'Bali Point',
        'Matarichi Chul',
        'Turtle Shape Rock',
        'Birds Cave',
      ],
      image: '/src/assets/images/konkan_coastal_lighthouse_1797782785716.jpg',
      imageAlt: 'Classic red and white coastal lighthouse perched on a green Konkan cliff above turquoise water',
    },
    {
      id: 'nivti-lighthouse-via-golden-rock',
      index: '05',
      title: 'Nivti Lighthouse via Golden Rock',
      duration: '3 Hours – 3 Hours 30 Minutes',
      priceLabel: 'Contact for Pricing',
      description:
        'Our most comprehensive coastal route uniting every backwater, dolphin, Nivti / Golden Rock, and lighthouse sightseeing point into one extended 19-point boat safari.',
      specialFeature: 'Unlimited Hold at Tsunami Island',
      routePoints: [
        'Tsunami Island',
        'Mangroves',
        'Mini Kerala',
        'Bhogve Beach',
        'Crocodile Shape Mountain',
        'Devbag Sangam',
        'Seagulls Birds Island',
        'Devbag Beach',
        'Dolphin Point',
        'Sargerao Rock',
        'Fort Nivti',
        'Golden Rock',
        'Nivti Beach',
        'British-Time Old Lighthouse',
        'Portuguese-Time New Lighthouse',
        'Bali Point',
        'Matarichi Chul',
        'Turtle Shape Rock',
        'Birds Cave',
      ],
      image: '/src/assets/images/konkan_sangam_sunset_1797781517582.jpg',
      imageAlt: 'Wooden safari boat gliding along a sweeping palm-fringed Konkan coastline where river waters meet the Arabian Sea',
      isFlagship: true,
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
        'Calm river waters meet the Arabian Sea for serene golden-hour cruising.',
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
      subtitle: 'Scenic Beach & Headland',
      bestTime: 'Morning to Late Afternoon',
      routeType: 'Shoreline Stretch',
      summary:
        'A sweeping golden shoreline framed by green headlands and open sea views.',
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
        'Head out on calm morning waters to spot wild dolphins in their habitat.',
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
        'Cruise beneath cliffside historic lighthouses overlooking the Arabian Sea.',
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
      subtitle: 'Island & Water Activities',
      bestTime: 'Morning & Mid-Day',
      routeType: 'Island Stop',
      summary:
        'Banana Boat, Jet Ski & Bumper Ride, subject to sea conditions.',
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
      category: 'Boating',
      caption: 'Morning departure carrying families in life jackets past palm-lined Konkan headlands.',
    },
    {
      id: 'gal-2',
      src: '/src/assets/images/about_shaded_boat_1797675999827.jpg',
      alt: 'Shaded wooden sightseeing boat with neatly arranged life jackets at calm pier',
      title: 'Shaded Family Vessel',
      category: 'Boating',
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
      category: 'Nature',
      caption: 'Sweeping palm-lined sandy bay curving toward forested coastal cliffs.',
    },
    {
      id: 'gal-6',
      src: '/src/assets/images/konkan_coastal_lighthouse_1797782785716.jpg',
      alt: 'Coastal lighthouse standing above a green laterite cliff overlooking the Arabian Sea',
      title: 'Lighthouse Cliff View',
      category: 'Nature',
      caption: 'Classic coastal lighthouse seen above rocky cliffs and swaying palms.',
    },
    {
      id: 'gal-7',
      src: '/src/assets/images/safari_mangrove_backwater_1797675999465.jpg',
      alt: 'Mirror-smooth green backwater surrounded by coastal mangrove forests',
      title: 'Emerald Mangrove Corridor',
      category: 'Nature',
      caption: 'Sheltered backwater stretches offering stillness and dappled morning light.',
    },
    {
      id: 'gal-8',
      src: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      alt: 'Two coastal dolphins leaping over calm sunlit swells at daybreak',
      title: 'Morning Dolphin Sighting',
      category: 'Nature',
      caption: 'Wild coastal dolphins gliding through golden sunrise swells on calm mornings.',
    },
    {
      id: 'gal-9',
      src: '/src/assets/images/konkan_sangam_sunset_1797781517582.jpg',
      alt: 'Wooden safari boat gliding where a palm-fringed Konkan river meets the Arabian Sea at sunset',
      title: 'Sangam Sunset Confluence',
      category: 'Nature',
      caption: 'Warm evening skies reflected across the river mouth meeting the Arabian Sea.',
    },
  ] as GalleryPhoto[],

  whyChooseUs: [
    {
      index: '01',
      title: 'Safety First',
      description: 'Safety precautions and responsible boating.',
    },
    {
      index: '02',
      title: 'Experienced Crew',
      description: 'Experienced licensed boat driver and local crew.',
    },
    {
      index: '03',
      title: 'Scenic Experiences',
      description: 'Discover beautiful Konkan coastal routes.',
    },
    {
      index: '04',
      title: 'Family Friendly',
      description: 'Welcoming boating experiences for families.',
    },
  ] as WhyChoosePillar[],

  googleReviews: {
    eyebrow: 'Google Reviews',
    heading: 'What Our Guests Say',
    subtitle: 'Real experiences. Genuine memories.',
    readReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Aquaventure+Boat+Safaris+Devbag',
    writeReviewUrl: 'https://g.page/r/CVsbDj8fD3CIEAE/review',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Aquaventure%20Boat%20Safaris%20Devbag&t=&z=14&ie=UTF8&iwloc=&output=embed',
    locationLabel: 'Aquaventure Boat Safaris · Devbag',
  } as GoogleReviewsConfig,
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

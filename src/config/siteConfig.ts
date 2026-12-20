export interface SafariExperience {
  id: string;
  index: string;
  title: string;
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
  placeholderTag: string;
  bestTime: string;
  routeType: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Boat Safaris' | 'Coast & Islands' | 'Sunsets & Wildlife';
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
 * destination names, and verified guest reviews before publishing.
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
   * Configurable WhatsApp enquiry number (digits only, include country code, no + or spaces).
   * Example: "919876543210"
   * Leave as placeholder until your live business number is ready.
   */
  contact: {
    whatsappNumber: '000000000000',
    whatsappDisplay: '[+XX XXXXX XXXXX — Replace WhatsApp Number]',
    phoneDisplay: '[+XX XXXXX XXXXX — Replace Phone Number]',
    email: '[bookings@your-domain.com]',
    address: '[Your Harbor, Jetty Name & Coastal Town, Region]',
    operatingHours: '[Daily Operating Hours, e.g., Morning to Sunset]',
    seasonNote: '[Replace with Local Boating Season Info]',
    isPlaceholderNumber: true,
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
    hero: {
      src: '/src/assets/images/konkan_hero_safari_boat_1797781514929.jpg',
      alt: 'Shaded Indian Konkan passenger safari boat carrying families in orange life jackets across emerald-turquoise Arabian Sea waters near a coconut-palm coastline',
    },
    about: {
      src: '/src/assets/images/about_shaded_boat_1797675999827.jpg',
      alt: 'Shaded wooden sightseeing boat moored on calm emerald estuary water with safety life jackets stowed aboard',
    },
  },

  about: {
    heading: 'Thoughtfully guided coastal voyages built around comfort and calm waters.',
    paragraphs: [
      'Aquaventure Boat Safaris is designed for travelers who want to experience the shoreline at an unhurried pace—gliding past sheltered bays, quiet backwaters, and open ocean horizons aboard clean, shaded sightseeing vessels.',
      'This template keeps every operational detail easy to customize. Simply update the central configuration file with your departure jetty, fleet details, local boating routes, and seasonal availability before going live.',
    ],
    pillars: [
      {
        label: 'Departure Point',
        value: '[Your Jetty / Boarding Point]',
      },
      {
        label: 'Boat Type',
        value: 'Sun-canopy shaded passenger boats',
      },
      {
        label: 'Guest Suitability',
        value: 'Families, couples & small groups',
      },
      {
        label: 'Booking Style',
        value: 'Direct enquiry & WhatsApp coordination',
      },
    ],
  },

  experiences: [
    {
      id: 'coastal-backwater-safari',
      index: '01',
      title: 'Scenic Coastal & Backwater Safari',
      category: 'Editable Sample Package',
      duration: 'Duration: [Customizable]',
      groupNote: 'Families & Groups',
      priceLabel: 'Rate on enquiry',
      description:
        'A relaxed flagship cruise connecting sheltered estuary channels with panoramic views of the open coast. Ideal for first-time visitors seeking photography, calm waters, and unhurried sightseeing.',
      highlights: [
        'Shaded deck seating',
        'Calm-water sightseeing route',
        'Flexible departure slots',
      ],
      image: '/src/assets/images/konkan_hero_safari_boat_1797781514929.jpg',
      imageAlt: 'Shaded Indian Konkan boat safari carrying families in life jackets along a palm-lined coastline',
      featured: true,
    },
    {
      id: 'dolphin-sunrise-cruise',
      index: '02',
      title: 'Morning Wildlife & Dolphin Spotting',
      category: 'Editable Sample Package',
      duration: 'Duration: [Early Morning Slot]',
      groupNote: 'Nature Lovers',
      priceLabel: 'Rate on enquiry',
      description:
        'Set out at first light when coastal waters are calmest. Experience the open sea breeze and respectful wildlife viewing along known morning routes. Sightings depend on natural sea conditions.',
      highlights: [
        'Early calm-sea departure',
        'Respectful viewing distance',
        'Scenic sunrise horizon',
      ],
      image: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      imageAlt: 'Two dolphins leaping gently across sunlit ocean waves at sunrise',
    },
    {
      id: 'island-sandbank-escape',
      index: '03',
      title: 'Island Hopping & Sandbank Escape',
      category: 'Editable Sample Package',
      duration: 'Duration: [Half-Day / Custom]',
      groupNote: 'Couples & Friends',
      priceLabel: 'Rate on enquiry',
      description:
        'Anchor near shallow aquamarine shallows and quiet sandbanks with time to unwind by the shore, take coastal photographs, and enjoy refreshing sea views away from crowded beaches.',
      highlights: [
        'Shallow-water coastal anchorage',
        'Unhurried beach stopover',
        'Private charter option available',
      ],
      image: '/src/assets/images/konkan_island_sandbank_1797781517365.jpg',
      imageAlt: 'Traditional shaded Konkan passenger boats anchored beside a golden sandbank and shallow turquoise lagoon',
    },
    {
      id: 'mangrove-estuary-voyage',
      index: '04',
      title: 'Quiet Mangrove & Backwater Drift',
      category: 'Editable Sample Package',
      duration: 'Duration: [Customizable]',
      groupNote: 'All Ages Welcome',
      priceLabel: 'Rate on enquiry',
      description:
        'Glide quietly beneath leafy coastal canopies and palm-lined river corridors. A peaceful, slow-paced journey suited to families, senior travelers, and birdwatching enthusiasts.',
      highlights: [
        'Smooth sheltered waterways',
        'Rich coastal greenery',
        'Ideal for quiet morning light',
      ],
      image: '/src/assets/images/safari_mangrove_backwater_1797675999465.jpg',
      imageAlt: 'Tranquil emerald backwater channel framed by dense mangroves and palms',
    },
  ] as SafariExperience[],

  destinations: [
    {
      id: 'confluence-point',
      index: '01',
      name: 'River-to-Sea Confluence',
      placeholderTag: '[Replace with Local Confluence Name]',
      bestTime: 'Late Afternoon & Sunset',
      routeType: 'Estuary to Open Coast',
      summary:
        'Where calm river waters merge into the wide horizon of the open sea—offering expansive reflections, shifting tidal patterns, and memorable golden-hour light.',
      details: [
        'Wide panoramic viewpoints from deck',
        'Calm crossing windows guided by crew',
        'Popular photography stop near sunset',
      ],
      image: '/src/assets/images/konkan_sangam_sunset_1797781517582.jpg',
      imageAlt: 'Konkan river estuary meeting the Arabian Sea at golden sunset with palm-fringed shoreline and wooden safari boat',
    },
    {
      id: 'sandbank-lagoon',
      index: '02',
      name: 'Secluded Sandbank & Lagoon',
      placeholderTag: '[Replace with Local Island Name]',
      bestTime: 'Mid-Morning Clarity',
      routeType: 'Offshore Coastal Anchorage',
      summary:
        'Bright shallow waters and soft pale sand framed by coastal greenery—a serene stop for gentle shoreline walks and clear-water vistas.',
      details: [
        'Accessible by boat during suitable tides',
        'Open views of the surrounding bay',
        'Scheduled rest time during island trips',
      ],
      image: '/src/assets/images/konkan_island_sandbank_1797781517365.jpg',
      imageAlt: 'Calm Konkan sandbank lagoon framed by coconut palms and shaded Indian sightseeing boats',
    },
    {
      id: 'mangrove-corridor',
      index: '03',
      name: 'Sheltered Mangrove Channels',
      placeholderTag: '[Replace with Backwater Name]',
      bestTime: 'Early Morning',
      routeType: 'Inland Backwater Loop',
      summary:
        'Mirror-smooth emerald waterways tucked beneath dense mangrove roots and coconut palms, sheltered from ocean swell and ideal for relaxed cruising.',
      details: [
        'Gentle ripples suited to every age group',
        'Shaded coastal foliage and birdlife',
        'Refreshing morning temperatures',
      ],
      image: '/src/assets/images/safari_mangrove_backwater_1797675999465.jpg',
      imageAlt: 'Calm emerald river channel winding through green coastal mangrove trees',
    },
    {
      id: 'open-sea-route',
      index: '04',
      name: 'Open-Horizon Coastal Stretch',
      placeholderTag: '[Replace with Local Beach / Bay Name]',
      bestTime: 'Sunrise & Early Morning',
      routeType: 'Scenic Shoreline Run',
      summary:
        'Follow the curve of forested headlands along deep blue-green coastal waters where morning light breaks across calm swells and wildlife occasionally surfaces.',
      details: [
        'Unobstructed ocean horizon views',
        'Steady cruising pace with shaded cover',
        'Conditions checked before every departure',
      ],
      image: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      imageAlt: 'Sunlight glinting across deep coastal swells with dolphins arching above the water',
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
      src: '/src/assets/images/konkan_island_sandbank_1797781517365.jpg',
      alt: 'Traditional shaded Konkan passenger boats resting in a shallow turquoise sandbank bay',
      title: 'Shallow Lagoon Anchorage',
      category: 'Coast & Islands',
      caption: 'Peaceful Konkan sandbanks bordered by bright aquamarine Arabian Sea water.',
    },
    {
      id: 'gal-4',
      src: '/src/assets/images/safari_mangrove_backwater_1797675999465.jpg',
      alt: 'Mirror-smooth green backwater surrounded by coastal mangrove forests',
      title: 'Emerald Mangrove Corridor',
      category: 'Coast & Islands',
      caption: 'Sheltered backwater stretches offering stillness and dappled morning light.',
    },
    {
      id: 'gal-5',
      src: '/src/assets/images/safari_dolphin_sunrise_1797675999850.jpg',
      alt: 'Two coastal dolphins leaping over calm sunlit swells at daybreak',
      title: 'First-Light Sea Life',
      category: 'Sunsets & Wildlife',
      caption: 'Wild coastal dolphins gliding through golden sunrise swells on calm mornings.',
    },
    {
      id: 'gal-6',
      src: '/src/assets/images/konkan_sangam_sunset_1797781517582.jpg',
      alt: 'Wooden safari boat gliding where a palm-fringed Konkan river meets the Arabian Sea at sunset',
      title: 'Golden-Hour Confluence',
      category: 'Sunsets & Wildlife',
      caption: 'Warm evening skies reflected across the river mouth meeting the open sea.',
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
      authorLabel: '[Guest Name — Sample Entry]',
      tripType: 'Scenic Coastal Safari',
      rating: 5,
    },
    {
      id: 'rev-2',
      quote:
        'Sample review placeholder: Replace this text with verified feedback from a family or small group who enjoyed the morning backwater or dolphin spotting cruise.',
      authorLabel: '[Family Traveler — Sample Entry]',
      tripType: 'Morning Wildlife & Backwater',
      rating: 5,
    },
    {
      id: 'rev-3',
      quote:
        'Sample review placeholder: Highlight an authentic quote about boarding ease, safety reassurance, and favorite sunset views shared by your customers.',
      authorLabel: '[Group Charter — Sample Entry]',
      tripType: 'Sunset Confluence Cruise',
      rating: 5,
    },
  ] as SampleReview[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const safeDigits = digits.length >= 8 && !/^0+$/.test(digits) ? digits : '';
  const encoded = encodeURIComponent(message);
  return safeDigits ? `https://wa.me/${safeDigits}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

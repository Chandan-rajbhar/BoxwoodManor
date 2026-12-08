/**
 * Authentic Boxwood Manor Living JSON mock data
 * Content & photography sourced from https://boxwoodmanorliving.com/
 */

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: '/assets/images/home-g10.jpg',
    eyebrow: 'Historic 1790s Century Farm',
    title: 'Where History, Beauty & Unforgettable Moments Come Together',
    subtitle: 'Set among ancient oaks, pecan orchards, and English boxwood gardens in Pendleton, SC.',
    ctaLabel: 'Book Your Event',
  },
  {
    id: 'slide-2',
    image: '/assets/images/home-g1.jpg',
    eyebrow: 'Near Greenville & Clemson',
    title: 'Timeless Southern Weddings Beneath Century-Old Oaks',
    subtitle: 'Romantic garden lawns, a restored 1790s farmhouse, and genuine Southern hospitality.',
    ctaLabel: 'Book Your Event',
  },
  {
    id: 'slide-3',
    image: '/assets/images/home-banner-1.jpg',
    eyebrow: 'Six Generations of Hospitality',
    title: 'Gather, Celebrate & Create Lasting Family Memories',
    subtitle: 'From intimate showers and milestone reunions to open-air pavilion receptions.',
    ctaLabel: 'Book Your Event',
  },
];

export const PERFECT_FOR_CARDS = [
  {
    id: 'weddings',
    number: '01',
    title: 'Weddings',
    description:
      'You’ve already found the one whom your soul loves… and we’re pretty sure you’ll feel the same way about our manor. Our peaceful countryside setting is the perfect place to begin your forever.',
    image: '/assets/images/svc-wedding-venue-home.jpg',
    icon: 'favorite',
    targetServiceId: 'wedding-venue',
  },
  {
    id: 'parties',
    number: '02',
    title: 'Parties & Celebrations',
    description:
      'Ready to laugh, dance, and celebrate beneath twinkly lights and wide-open skies? From birthdays and anniversaries to reunions and baby showers, we love bringing your favorite people together.',
    image: '/assets/images/svc-family-gathering-home.jpg',
    icon: 'celebration',
    targetServiceId: 'family-gathering',
  },
  {
    id: 'community',
    number: '03',
    title: 'Formal Affairs & Workshops',
    description:
      'Workshops, classes, retreats, and seasonal gatherings—our doors are open to the community. From corporate strategy days to creative craft afternoons, Boxwood Manor is a warm place to connect.',
    image: '/assets/images/home-h6.jpg',
    icon: 'groups',
    targetServiceId: 'event-venue',
  },
];

export const CATEGORY_CHIPS = [
  { id: 'all', label: 'All', icon: 'home' },
  { id: 'wedding', label: 'Wedding', icon: 'favorite' },
  { id: 'reunion', label: 'Reunion', icon: 'groups' },
  { id: 'shower', label: 'Shower', icon: 'local_florist' },
  { id: 'gathering', label: 'Gathering', icon: 'wine_bar' },
  { id: 'event', label: 'Event', icon: 'celebration' },
];

export const SERVICES = [
  {
    id: 'century-farm-venue',
    title: 'Century Farm Venue',
    category: 'wedding',
    shortTag: '200+ Years of Heritage',
    location: 'Pendleton, South Carolina',
    startingPrice: '$2,500',
    priceUnit: '/event',
    rating: 4.9,
    guestsHosted: '150+ guests hosted',
    capacity: 'Up to 180 guests',
    image: '/assets/images/svc-century-farm-home.jpg',
    photos: [
      '/assets/images/svc-century-farm-home.jpg',
      '/assets/images/service-century-farm.webp',
      '/assets/images/gallery-garden-1.webp',
      '/assets/images/gallery-interior-1.jpg',
    ],
    summary:
      'Designated as a working Century Farm cared for by six generations since the late 1700s, blending historic architecture with rolling pastures.',
    description:
      'Nestled in the heart of the South Carolina countryside near Clemson, Boxwood Manor is a piece of living history. Historic farmhouse chimneys, rolling pastures, pecan orchards, tranquil fish ponds, and open-air pavilions combine to offer rustic charm and timeless Southern elegance for your milestone day.',
    highlights: [
      'Circa 1790s historic main farmhouse for portraits & cocktail hours',
      'Acres of manicured English boxwood gardens and perennial blooms',
      'Tranquil ponds, pecan orchard, and rustic historic barns',
      'Private bridal dressing suites & shaded verandas',
    ],
    facilities: [
      { icon: 'local_parking', label: 'Parking' },
      { icon: 'yard', label: 'Lawn' },
      { icon: 'restaurant', label: 'Catering Area' },
      { icon: 'weekend', label: 'Bridal Suite' },
    ],
    miniTestimonial: {
      quote:
        'Boxwood Manor is a gorgeous 1790s southern home & farm handed down for generations. A beautiful setting for any event!',
      author: 'Sarah & Clay H.',
      event: 'Autumn Century Farm Wedding',
    },
  },
  {
    id: 'destination-wedding',
    title: 'Destination Wedding',
    category: 'wedding',
    shortTag: 'Between Atlanta & Charlotte',
    location: 'Pendleton / Upstate SC',
    startingPrice: '$3,200',
    priceUnit: '/weekend',
    rating: 5.0,
    guestsHosted: '200+ guests hosted',
    capacity: 'Up to 200 guests',
    image: '/assets/images/svc-destination-wedding-home.jpg',
    photos: [
      '/assets/images/svc-destination-wedding-home.jpg',
      '/assets/images/service-destination-wedding.jpg',
      '/assets/images/gallery-wedding-2.jpg',
      '/assets/images/gallery-wedding-3.jpg',
    ],
    summary:
      'A serene Upstate SC countryside escape just two hours from Atlanta and Charlotte—where romance blooms without airport stress.',
    description:
      'Perfectly situated between Atlanta, GA and Charlotte, NC, Boxwood Manor welcomes traveling families to a peaceful Southern estate. A winding drive framed by boxwood hedges opens to fragrant gardenias, a rose garden ceremony site, and twilight dancing beneath string lights.',
    highlights: [
      'Convenient central location ~2 hours from Atlanta & Charlotte',
      'Full weekend celebration options with rehearsal dinner spaces',
      'The Grand Lawn, Historic Manor, and Vaulted Pavilion',
      'Dedicated on-site coordination from Miss Annette & family',
    ],
    facilities: [
      { icon: 'luggage', label: 'Weekend Access' },
      { icon: 'yard', label: 'Grand Lawn' },
      { icon: 'music_note', label: 'Pavilion Sound' },
      { icon: 'local_parking', label: 'Guest Parking' },
    ],
    miniTestimonial: {
      quote:
        'Our guests drove in from Atlanta and Charleston and fell in love with the peaceful gardens the moment they turned up the drive.',
      author: 'Emily & Jordan R.',
      event: 'Destination Garden Wedding',
    },
  },
  {
    id: 'wedding-venue',
    title: 'Wedding Venue',
    category: 'wedding',
    shortTag: 'English Boxwood Gardens',
    location: 'Near Anderson & Clemson, SC',
    startingPrice: '$2,800',
    priceUnit: '/day',
    rating: 4.9,
    guestsHosted: '180+ couples wed',
    capacity: '20 – 180 guests',
    image: '/assets/images/svc-wedding-venue-home.jpg',
    photos: [
      '/assets/images/svc-wedding-venue-home.jpg',
      '/assets/images/service-wedding-venue.jpg',
      '/assets/images/gallery-wedding-1.jpg',
      '/assets/images/gallery-wedding-4.jpg',
    ],
    summary:
      'Where timeless Southern charm meets the romantic grace of an English garden—designed for intimate elopements or grand receptions.',
    description:
      'Every path, archway, and courtyard at Boxwood Manor tells a story. Exchange vows beside the reflective pond surrounded by roses and sculpted boxwood hedges, host cocktail hour beneath the magnolia canopy, and dine inside our vaulted Pavilion or sunlit lawns.',
    highlights: [
      'Multiple ceremony backdrops: pondside, oak grove & rose garden',
      'Seamless indoor/outdoor rain backup options included',
      'Flexible vendor policy—bring your dream caterer & florist',
      'Golden-hour portraits across meadows and historic brickwork',
    ],
    facilities: [
      { icon: 'favorite', label: 'Ceremony Site' },
      { icon: 'weekend', label: 'Bridal Suite' },
      { icon: 'umbrella', label: 'Rain Backup' },
      { icon: 'restaurant', label: 'Prep Kitchen' },
    ],
    miniTestimonial: {
      quote:
        'Annette made everything go smoothly. She went above and beyond in helping us have a beautiful wedding full of beauty, style, and history!',
      author: 'Hannah & Lucas M.',
      event: 'Spring Garden Ceremony',
    },
  },
  {
    id: 'family-reunion',
    title: 'Family Reunion',
    category: 'reunion',
    shortTag: 'Generations Together',
    location: 'Pendleton / Anderson, SC',
    startingPrice: '$1,450',
    priceUnit: '/day',
    rating: 4.9,
    guestsHosted: '90+ family reunions',
    capacity: '25 – 150 guests',
    image: '/assets/images/svc-family-reunion-home.jpg',
    photos: [
      '/assets/images/svc-family-reunion-home.jpg',
      '/assets/images/service-family-reunion.jpg',
      '/assets/images/gallery-event-2.jpg',
      '/assets/images/gallery-garden-3.webp',
    ],
    summary:
      'A storybook farm estate built on two centuries of family gatherings—room for lawn games, home-cooked feasts, and multi-generation portraits.',
    description:
      'Boxwood Manor was built on a legacy of gathering. Our sprawling lawns, shaded wrap-around porches, and open meadows give cousins room to play while grandparents relax in rocking chairs, creating effortless togetherness across every generation.',
    highlights: [
      'Shaded porches and accessible ground-floor gathering spaces',
      'Open lawns ideal for cornhole, picnics, and group photography',
      'Flexible setups for sit-down dinners, BBQs, or family potlucks',
      'Easy access from Greenville, Clemson, and I-85',
    ],
    facilities: [
      { icon: 'groups', label: 'Lawn Games' },
      { icon: 'accessible', label: 'Accessible' },
      { icon: 'deck', label: 'Shaded Porch' },
      { icon: 'local_parking', label: 'Ample Parking' },
    ],
    miniTestimonial: {
      quote:
        'Hosting our 70-person family reunion here felt like stepping back into grandmother’s country home—warm, relaxed, and unforgettable.',
      author: 'The Caldwell Family',
      event: 'Annual Family Reunion',
    },
  },
  {
    id: 'family-gathering',
    title: 'Family Gathering',
    category: 'gathering',
    shortTag: 'Milestones & Anniversaries',
    location: 'Pendleton, SC',
    startingPrice: '$1,200',
    priceUnit: '/event',
    rating: 4.8,
    guestsHosted: '120+ gatherings',
    capacity: '15 – 100 guests',
    image: '/assets/images/svc-family-gathering-home.jpg',
    photos: [
      '/assets/images/svc-family-gathering-home.jpg',
      '/assets/images/service-family-gathering.jpg',
      '/assets/images/gallery-event-3.jpg',
      '/assets/images/gallery-interior-3.jpg',
    ],
    summary:
      'Celebrate milestone birthdays, golden anniversaries, graduations, and holiday dinners in a warm historic manor that feels like home.',
    description:
      'Whether you’re toasting 50 years of marriage on the veranda or celebrating a Clemson graduation surrounded by flowers, Boxwood Manor offers intimate indoor parlors and sunlit garden terraces tailored to your family’s rhythm.',
    highlights: [
      'Restored 1790s manor parlors for cozy indoor dining',
      'Spacious garden patios for twilight mingling under string lights',
      'Optional on-site DJ services by Ty & custom floral styling',
      'No crowded restaurant noise—the entire estate is yours',
    ],
    facilities: [
      { icon: 'wine_bar', label: 'Dining Hall' },
      { icon: 'deck', label: 'Veranda' },
      { icon: 'music_note', label: 'Sound System' },
      { icon: 'photo_camera', label: 'Photo Spots' },
    ],
    miniTestimonial: {
      quote:
        'Wonderful place filled with history! Miss Annette and her family treated our anniversary dinner guests like lifelong neighbors.',
      author: 'Margaret & Thomas B.',
      event: '40th Anniversary Celebration',
    },
  },
  {
    id: 'event-venue',
    title: 'Event Venue',
    category: 'event',
    shortTag: 'Retreats, Galas & Workshops',
    location: 'Greenville–Clemson Corridor',
    startingPrice: '$1,850',
    priceUnit: '/day',
    rating: 4.9,
    guestsHosted: '140+ special events',
    capacity: '20 – 200 guests',
    image: '/assets/images/svc-event-venue-home.jpg',
    photos: [
      '/assets/images/svc-event-venue-home.jpg',
      '/assets/images/service-event-venue.jpg',
      '/assets/images/gallery-event-4.jpg',
      '/assets/images/creative-handwork.jpg',
    ],
    summary:
      'Versatile indoor and outdoor spaces for corporate retreats, community markets, creative craft workshops, and seasonal celebrations.',
    description:
      'Replace fluorescent hotel conference rooms with fresh Carolina air, private pastures, and inspiring historic charm. From executive strategic offsites to Miss Annette’s signature quilting, pottery kiln firings, and vendor markets, the Manor adapts to your agenda.',
    highlights: [
      'Complete estate privacy for confidential executive retreats',
      'Four distinct spaces: Grand Lawn, Orchard Terrace, Manor & Pavilion',
      'Home to the SC Upstate Heritage Quilt Trail & Fire Song Anagama kiln',
      'Custom table, chair, and breakout lounge configurations',
    ],
    facilities: [
      { icon: 'wifi', label: 'Estate Wi-Fi' },
      { icon: 'celebration', label: 'Pavilion' },
      { icon: 'restaurant', label: 'Catering Prep' },
      { icon: 'local_parking', label: 'Coach Parking' },
    ],
    miniTestimonial: {
      quote:
        'Our leadership team got more clarity in one afternoon on the veranda at Boxwood Manor than in six months of city boardrooms.',
      author: 'David K., Upstate Manufacturing',
      event: 'Executive Strategy Retreat',
    },
  },
  {
    id: 'baby-shower',
    title: 'Baby Shower',
    category: 'shower',
    shortTag: 'Garden Tea & Brunch',
    location: 'Near Anderson & Clemson, SC',
    startingPrice: '$950',
    priceUnit: '/half-day',
    rating: 5.0,
    guestsHosted: '80+ showers hosted',
    capacity: '15 – 80 guests',
    image: '/assets/images/svc-baby-shower-home.jpg',
    photos: [
      '/assets/images/svc-baby-shower-home.jpg',
      '/assets/images/service-baby-shower.jpg',
      '/assets/images/blog-5.jpg',
      '/assets/images/gallery-garden-4.webp',
    ],
    summary:
      'Celebrate a new arrival with a sunlit garden tea party, pastel brunch under the crepe myrtles, or cozy covered patio gathering.',
    description:
      'Welcoming a new life deserves a setting as joyful and radiant as the love surrounding the parents-to-be. Enjoy effortless indoor-outdoor flow across blooming boxwood walkways, covered porches, and charming dessert-table corners.',
    highlights: [
      'Dreamy backdrops for balloon arches, mimosa bars & floral displays',
      'Covered porch & pavilion options for all-weather peace of mind',
      'Natural floral scenery reduces the need for heavy extra décor',
      'Partner recommendations for local bakers, florists & stylists',
    ],
    facilities: [
      { icon: 'local_florist', label: 'Rose Garden' },
      { icon: 'deck', label: 'Covered Porch' },
      { icon: 'cake', label: 'Dessert Area' },
      { icon: 'weekend', label: 'Gift Lounge' },
    ],
    miniTestimonial: {
      quote:
        'Our daughter’s garden baby shower looked straight out of a Southern magazine. Every photo in front of the boxwoods is priceless.',
      author: 'Laura P.',
      event: 'Spring Garden Baby Shower',
    },
  },
];

export const ABOUT_DATA = {
  story: {
    eyebrow: 'Circa 1790 · Six Generations',
    title: 'The Story of Boxwood Manor',
    lead: 'Boxwood Manor is a historic Southern farmhouse built in 1790, lovingly preserved through six generations of care in Pendleton, South Carolina.',
    paragraphs: [
      'Nestled in the heart of the Upstate countryside, surrounded by pecan orchards, open pastures, tranquil fish ponds, and timeless English boxwood gardens, the Manor brings living history to life while offering effortless comfort for modern celebrations.',
      'Every hand-laid brick chimney, weathered barn beam, and boxwood-lined pathway tells a story. From late-18th-century homestead roots to today’s vibrant weddings, reunions, and community markets, Boxwood Manor remains a sanctuary where past and present blend seamlessly.',
      'We are also proud to be part of the SC Upstate Heritage Quilt Trail with three painted barn quilts mounted on the property, as well as home to the Fire Song wood-fired Anagama pottery kiln.',
    ],
    values: [
      {
        title: 'Preservation',
        text: 'Honoring the 1790s craftsmanship, orchards, and century-old heritage that have defined the estate for over two centuries.',
        icon: 'account_balance',
      },
      {
        title: 'Hospitality',
        text: 'Treating every couple, family, and community guest with genuine warmth, care, and unhurried Southern grace.',
        icon: 'volunteer_activism',
      },
      {
        title: 'Flexibility & Creativity',
        text: 'Versatile indoor parlors, sunlit lawns, and rustic pavilions that adapt as a blank canvas for your vision.',
        icon: 'auto_awesome',
      },
      {
        title: 'Quality & Comfort',
        text: 'Thoughtful modern amenities, bridal suites, and accessible grounds so every event unfolds smoothly.',
        icon: 'verified',
      },
    ],
  },
  missAnnette: {
    name: 'Annette Buchanan',
    title: 'Owner, Host & Creative Force',
    image: '/assets/images/miss-annette.png',
    secondaryImage: '/assets/images/creative-handwork.jpg',
    bio: [
      'Raised in the very heart of Boxwood Manor, Miss Annette’s childhood was intertwined with the rhythms of farm life—exploring the pecan orchards, pastures, ponds, and barns that have belonged to her family for generations.',
      'She pursued formal studies in Clothing and Textiles with a minor in Home Furnishings, later teaching textiles, foods and nutrition, and entrepreneurship while mentoring community members.',
      'At Boxwood Manor, Annette blends historical preservation with hands-on artistry—hosting quilting, embroidery, crochet, pottery, and seasonal workshops alongside weddings and life celebrations.',
    ],
    funFacts: [
      'SC Upstate Heritage Quilt Trail host with 3 painted barn quilts',
      'Home to the "Fire Song" Anagama wood-fired kiln (fired 4x/year up to 2,300°F)',
      '6th-generation steward of the 1790s Pendleton homestead',
    ],
  },
  team: [
    {
      id: 'annette',
      name: 'Miss Annette',
      role: 'Owner, Host & Event Coordinator',
      image: '/assets/images/miss-annette.png',
      bio: 'The heart and guiding spirit of Boxwood Manor. Personally coordinates inquiries, tours, and event details from first call to final farewell.',
    },
    {
      id: 'ty',
      name: 'Ty',
      role: 'Groundskeeper & Professional DJ',
      image: '/assets/images/team-ty.jpg',
      bio: 'Keeps the boxwood gardens, meadows, and lawns immaculate—and brings celebrations to life as an experienced event DJ.',
    },
    {
      id: 'sherry',
      name: 'Sherri',
      role: 'Special Events Coordinator',
      image: '/assets/images/team-sherry.jpg',
      bio: 'Organizes local vendor markets, themed gatherings, and birthday celebrations with creative flair and thoughtful attention to detail.',
    },
    {
      id: 'grands',
      name: 'Colson, Grands & Great-Grands',
      role: 'The Helping Hands',
      image: '/assets/images/team-grands.png',
      bio: 'Four generations on the farm pitching in—from arranging tables and watering blooms to ensuring every guest feels at home.',
    },
    {
      id: 'savannah',
      name: 'Savannah & Her Fiancé',
      role: 'Creative Arts & Event Support',
      image: '/assets/images/team-savannah.png',
      bio: 'Leads children’s art & craft activities and lends warm, energetic support throughout weddings and family celebrations.',
    },
    {
      id: 'oliver',
      name: 'Oliver',
      role: 'Official Greeter & Morale Booster',
      image: '/assets/images/team-oliver.webp',
      bio: 'Our beloved Westie who greets visitors with enthusiastic tail wags and Southern charm on every venue tour.',
    },
  ],
  whyChooseUs: [
    'Historic 1790s farmhouse & Century Farm heritage maintained by 6 generations',
    'Four generations living & caring for the estate daily—genuine family warmth',
    'Indoor + outdoor versatility across lawns, orchards, ponds, barns & pavilion',
    'Freedom to choose your own trusted caterers, florists, and photographers',
    'Peaceful countryside privacy near Greenville, Anderson & Clemson, SC',
  ],
};

export const GALLERY_CATEGORIES = ['All', 'Weddings', 'Gardens', 'Interiors', 'Events'];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'Weddings',
    title: 'Golden Hour Bridal Portrait',
    caption: 'Natural light portrait along the historic estate drive.',
    image: '/assets/images/onboarding-welcome.jpg',
    aspect: 'tall',
  },
  {
    id: 'gal-2',
    category: 'Gardens',
    title: 'Sculpted English Boxwoods',
    caption: 'Century-old boxwood hedges framing the ceremony walkway.',
    image: '/assets/images/gallery-garden-1.webp',
    aspect: 'medium',
  },
  {
    id: 'gal-3',
    category: 'Weddings',
    title: 'Oak Canopy Ceremony',
    caption: 'Vows exchanged beneath towering Carolina oaks.',
    image: '/assets/images/gallery-wedding-1.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    category: 'Interiors',
    title: '1790s Farmhouse Parlor',
    caption: 'Original woodwork, heirloom furnishings, and warm light.',
    image: '/assets/images/gallery-interior-1.jpg',
    aspect: 'tall',
  },
  {
    id: 'gal-5',
    category: 'Events',
    title: 'Twilight Pavilion Celebration',
    caption: 'String lights and laughter across the open-air reception.',
    image: '/assets/images/gallery-event-1.jpg',
    aspect: 'medium',
  },
  {
    id: 'gal-6',
    category: 'Weddings',
    title: 'Bridal Bouquet & Lace',
    caption: 'Soft garden florals gathered on the manor veranda.',
    image: '/assets/images/gallery-wedding-2.jpg',
    aspect: 'tall',
  },
  {
    id: 'gal-7',
    category: 'Gardens',
    title: 'Reflective Pond & Meadow',
    caption: 'Peaceful waterside views for engagement and family photos.',
    image: '/assets/images/gallery-garden-2.webp',
    aspect: 'medium',
  },
  {
    id: 'gal-8',
    category: 'Interiors',
    title: 'Bridal Dressing Suite',
    caption: 'Quiet sunlit preparation space inside the historic home.',
    image: '/assets/images/gallery-interior-2.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-9',
    category: 'Events',
    title: 'Multi-Generation Family Lawn',
    caption: 'Room for yard games, picnics, and sunset group portraits.',
    image: '/assets/images/gallery-event-2.jpg',
    aspect: 'medium',
  },
  {
    id: 'gal-10',
    category: 'Weddings',
    title: 'First Look in the Orchard',
    caption: 'Intimate moment among the historic pecan trees.',
    image: '/assets/images/gallery-wedding-3.jpg',
    aspect: 'tall',
  },
  {
    id: 'gal-11',
    category: 'Gardens',
    title: 'Spring Blossoms & Pathways',
    caption: 'Seasonal perennial blooms bordering the boxwood terrace.',
    image: '/assets/images/gallery-garden-3.webp',
    aspect: 'medium',
  },
  {
    id: 'gal-12',
    category: 'Interiors',
    title: 'Heirloom Dining Room',
    caption: 'Classic Southern craftsmanship for intimate rehearsal dinners.',
    image: '/assets/images/gallery-interior-3.jpg',
    aspect: 'tall',
  },
  {
    id: 'gal-13',
    category: 'Events',
    title: 'Garden Shower Tablescape',
    caption: 'Curated linens and wildflowers beneath the veranda.',
    image: '/assets/images/gallery-event-3.jpg',
    aspect: 'medium',
  },
  {
    id: 'gal-14',
    category: 'Weddings',
    title: 'Just Married Toast',
    caption: 'Celebrating under wide-open Pendleton skies.',
    image: '/assets/images/gallery-wedding-4.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-15',
    category: 'Gardens',
    title: 'Manor Veranda & Lawns',
    caption: 'Sweeping views across 18th-century pastures.',
    image: '/assets/images/gallery-garden-4.webp',
    aspect: 'medium',
  },
  {
    id: 'gal-16',
    category: 'Interiors',
    title: 'Vintage Hearth & Chimneys',
    caption: 'Hand-laid brick and historic architectural details.',
    image: '/assets/images/gallery-interior-4.jpg',
    aspect: 'medium',
  },
  {
    id: 'gal-17',
    category: 'Gardens',
    title: 'Historic Estate Grounds',
    caption: 'Sunlit meadows and heritage boxwoods from the estate.',
    image: '/assets/images/home-banner-2.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-18',
    category: 'Weddings',
    title: 'Boxwood Manor Drive',
    caption: 'Classic Southern arrival framed by historic oaks.',
    image: '/assets/images/home-g10.jpg',
    aspect: 'tall',
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Tracy B. F.',
    eventType: 'Wedding Celebration',
    date: 'Boxwood Manor Guest',
    rating: 5,
    avatar: '/assets/images/review-tracy.jpg',
    quote:
      'Annette, made everything go smoothly. She went above and beyond in helping us have a beautiful wedding. The manor is full of beauty, style, history, and everything you could want for a beautiful event! Keep Boxwood Manor in mind when you plan your next big event.',
  },
  {
    id: 'rev-2',
    name: 'GPR',
    eventType: 'Century Farm Event',
    date: 'Boxwood Manor Guest',
    rating: 5,
    avatar: '/assets/images/review-gpr.jpg',
    quote:
      "Boxwood Manor is a gorgeous 1790's southern home & farm that has been handed down for several generations. Adjacent fish ponds, fields of pasture grass, sunflowers, soybeans, corn, or wheat surround the countryside. A beautiful setting for any event!",
  },
  {
    id: 'rev-3',
    name: 'Linda H. M.',
    eventType: 'Heritage Gathering',
    date: 'Boxwood Manor Guest',
    rating: 5,
    avatar: '/assets/images/review-linda.jpg',
    quote: 'Wonderful place filled with history! And the hostess is terrific!',
  },
  {
    id: 'rev-4',
    name: 'Jenni T. T.',
    eventType: 'Special Event',
    date: 'Boxwood Manor Guest',
    rating: 5,
    avatar: '/assets/images/review-jenni.jpg',
    quote: 'Amazing owner and amazing events!! Would highly recommend!!',
  },
];

export const BLOG_CATEGORIES = ['All', 'Weddings', 'Events & Retreats', 'Family & Showers'];

export const BLOG_POSTS = [
  {
    id: 'intimate-life-celebration',
    title: 'Intimate Life Celebration in Greenville South Carolina',
    category: 'Family & Showers',
    date: 'November 18, 2025',
    readTime: '4 min read',
    author: 'Miss Annette',
    image: '/assets/images/blog-1.png',
    excerpt:
      'Why a quiet countryside estate creates the calm, authentic atmosphere families crave for graduations, anniversaries, and baby showers.',
    paragraphs: [
      'Important milestones in life—graduations, milestone anniversaries, retirements, and baby showers—deserve space for honest conversation, unhurried hugs, and timeless family photographs without the bustle of crowded city restaurants.',
      'Open blue skies, mature shade trees, and flowering boxwood borders naturally calm the pace of an event. Guests can stroll between shaded porches, lawn games, and garden seating rather than staying locked around one dining table all evening.',
      'Because nature already provides a rich backdrop of greenery and seasonal blooms, hosts need far less extra decoration—letting genuine connection take center stage.',
    ],
    relatedIds: ['small-group-wedding-venue', 'baby-shower-outdoor-advantages'],
  },
  {
    id: 'countryside-corporate-events',
    title: 'A Countryside Suitable Venue for South Carolina Corporate Events',
    category: 'Events & Retreats',
    date: 'November 10, 2025',
    readTime: '5 min read',
    author: 'Boxwood Manor Team',
    image: '/assets/images/blog-2.png',
    excerpt:
      'Replacing fluorescent conference rooms with fresh Carolina air, private pastures, and focused strategic collaboration.',
    paragraphs: [
      'Creative breakthroughs rarely happen staring at a blank hotel conference wall. When teams step onto historic grounds surrounded by mature trees and rolling pastures, stress drops and strategic focus sharpens immediately.',
      'Unlike shared hotel hallways, reserving a private countryside estate guarantees complete confidentiality for executive planning sessions and sensitive board discussions.',
      'Conveniently located near Greenville, Anderson, and Clemson, Boxwood Manor blends indoor parlor meeting areas with open-air pavilions for team luncheons and celebrations.',
    ],
    relatedIds: ['intimate-life-celebration', 'family-gathering-popularity'],
  },
  {
    id: 'small-group-wedding-venue',
    title: 'The Wedding Venue for Small Groups in Greenville South Carolina',
    category: 'Weddings',
    date: 'November 2, 2025',
    readTime: '4 min read',
    author: 'Miss Annette',
    image: '/assets/images/blog-3.png',
    excerpt:
      'How micro-weddings and intimate ceremonies thrive amid historic brickwork, boxwood hedges, and twilight garden lights.',
    paragraphs: [
      'More Upstate South Carolina couples are choosing meaningful, intimate celebrations with their closest 25 to 75 loved ones—trading rushed timelines for long candlelit dinners and heartfelt toasts.',
      'At Boxwood Manor, smaller weddings never feel lost in an oversized ballroom. Our rose garden, manor veranda, and orchard terrace wrap intimate groups in warmth and natural beauty.',
      'With flexible indoor-outdoor flow and guidance from Miss Annette and Ty, every detail feels personal, unhurried, and true to your story.',
    ],
    relatedIds: ['intimate-life-celebration', 'countryside-corporate-events'],
  },
  {
    id: 'family-gathering-popularity',
    title: 'Why Are Outdoor Family Gathering Venues in Clemson Growing in Popularity?',
    category: 'Family & Showers',
    date: 'October 19, 2025',
    readTime: '4 min read',
    author: 'Sherri Buchanan',
    image: '/assets/images/blog-4.jpg',
    excerpt:
      'Multi-generational families are rediscovering the joy of open lawns, shaded porches, and heritage farmsteads.',
    paragraphs: [
      'Finding a single venue that delights toddlers, teens, parents, and grandparents alike can feel daunting indoors. An estate farmstead solves that effortlessly.',
      'Accessible ground-level verandas keep elders comfortable in the shade while younger cousins enjoy lawn games across the meadow—all within easy reach of Clemson and Pendleton accommodations.',
    ],
    relatedIds: ['intimate-life-celebration', 'baby-shower-outdoor-advantages'],
  },
  {
    id: 'baby-shower-outdoor-advantages',
    title: 'What Are The Advantages of an Outdoor Venue for a Baby Shower?',
    category: 'Family & Showers',
    date: 'October 5, 2025',
    readTime: '3 min read',
    author: 'Miss Annette',
    image: '/assets/images/blog-5.jpg',
    excerpt:
      'From sunlit brunch tables to effortless floral photo ops, discover why garden showers create unforgettable memories.',
    paragraphs: [
      'Natural daylight is every photographer’s best friend. Hosting a baby shower surrounded by blooming boxwoods and crepe myrtles gives every candid smile a soft, joyful glow.',
      'Paired with covered porch and pavilion weather backups, parents-to-be enjoy fresh garden air with complete peace of mind in every season.',
    ],
    relatedIds: ['intimate-life-celebration', 'small-group-wedding-venue'],
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    category: 'Capacity',
    question: 'How many guests can Boxwood Manor accommodate?',
    answer:
      'We comfortably host intimate gatherings of 15–30 guests inside the historic manor or veranda, and up to 180–200 guests across the Grand Lawn, Boxwood Gardens, and open-air Pavilion.',
  },
  {
    id: 'faq-2',
    category: 'Catering',
    question: 'Do we have to use an in-house caterer?',
    answer:
      'No! We offer an open vendor policy so you can choose your favorite licensed caterer, baker, or family-style dining option. We also have a dedicated catering prep area and can recommend trusted Upstate SC partners.',
  },
  {
    id: 'faq-3',
    category: 'Vendors',
    question: 'Are outside florists, photographers, and DJs welcome?',
    answer:
      'Yes, you are welcome to bring any insured photographer, florist, planner, or entertainment team you love. Ty, our groundskeeper, is also an experienced professional DJ available for booking.',
  },
  {
    id: 'faq-4',
    category: 'Parking',
    question: 'Is there on-site parking and accessibility for older guests?',
    answer:
      'Yes, Boxwood Manor provides ample on-site countryside parking right on the estate with convenient drop-off access near the manor porch, gardens, and restrooms for guests of all ages.',
  },
  {
    id: 'faq-5',
    category: 'Rules & Policies',
    question: 'What happens if it rains on our wedding or event day?',
    answer:
      'We include flexible indoor and covered backup options—including our covered Pavilion and historic Manor spaces—so your celebration transitions smoothly without stress.',
  },
  {
    id: 'faq-6',
    category: 'Rules & Policies',
    question: 'What are your décor and alcohol policies?',
    answer:
      'We welcome personal décor, florals, and string lighting (no confetti, glitter, or nails in historic woodwork). Beer, wine, and champagne may be served by a licensed, insured bartender in accordance with SC guidelines.',
  },
  {
    id: 'faq-7',
    category: 'Booking & Tours',
    question: 'How far in advance should we book and how do quotes work?',
    answer:
      'Because every event is tailored to your vision, guest count, and spaces used, Miss Annette prepares a custom quote within 48 hours of your inquiry. Popular spring and autumn weekends often book 6–14 months ahead.',
  },
];

// Indicative booked and held days by YYYY-MM-DD (relative to current/upcoming months generated dynamically too)
export const STATIC_BOOKED_DATES = [
  '2026-12-12',
  '2026-12-19',
  '2026-12-26',
  '2027-01-09',
  '2027-01-16',
  '2027-01-23',
  '2027-02-14',
  '2027-02-20',
  '2027-03-13',
  '2027-03-27',
  '2027-04-10',
  '2027-04-17',
  '2027-04-24',
  '2027-05-08',
  '2027-05-15',
  '2027-05-22',
];

export const STATIC_HELD_DATES = [
  '2026-12-13',
  '2026-12-20',
  '2027-01-30',
  '2027-02-27',
  '2027-03-20',
  '2027-04-03',
  '2027-05-01',
];

export const TOUR_TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-welcome',
    title: 'Welcome to Boxwood Manor',
    body: 'Explore our 1790s estate spaces, save your favorite venues & photos, or request a custom quote within 48 hours.',
    time: 'Just now',
    read: false,
    type: 'info',
  },
];

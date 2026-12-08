/**
 * Single source of truth for Boxwood Manor Living brand metadata,
 * contact details, disclaimers, and theme presets.
 */

export const APP_CONFIG = {
  brandName: 'Boxwood Manor',
  brandFullName: 'Boxwood Manor Living',
  established: 'Est. 1790',
  tagline: 'Where History, Beauty, and Unforgettable Moments Come Together',
  subTagline: 'Historic 1790s Century-Farm Wedding & Event Venue in Pendleton, SC',
  regionLine: 'Near Greenville, Anderson & Clemson, South Carolina',
  address: {
    street: '1790 Boxwood Mnr',
    city: 'Pendleton',
    state: 'SC',
    zip: '29670',
    full: '1790 Boxwood Mnr, Pendleton, SC 29670',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=1790+Boxwood+Mnr,+Pendleton,+SC+29670&t=&z=14&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=1790+Boxwood+Mnr,+Pendleton,+SC+29670',
  },
  contact: {
    phoneDisplay: '864-934-7280',
    phoneHref: 'tel:+18649347280',
    email: 'boxwoodmanor@gmail.com',
    emailHref: 'mailto:boxwoodmanor@gmail.com',
    website: 'https://boxwoodmanorliving.com/',
    hostName: 'Miss Annette Buchanan',
    hostTitle: 'Owner, Host & Event Coordinator',
  },
  social: {
    facebook: 'https://www.facebook.com/Boxwood-Manor-105388426222185',
    pinterest: 'https://www.pinterest.com/search/pins/?q=Boxwood%20Manor%20Pendleton%20SC',
  },
  booking: {
    responsePromise: "We'll respond within 48 hours with a custom quote",
    tourDurationMinutes: 45,
    maxCapacity: 200,
    minCapacity: 10,
  },
  disclaimer:
    'Dates shown are indicative; Miss Annette confirms final availability and custom estate pricing within 48 hours of inquiry.',
  copyright: '© 2026 Boxwood Manor Living · Pendleton, SC',
  themes: [
    { id: 'boxwood', label: 'Linen Ivory', swatch: '#A2A07E', mode: 'light' },
    { id: 'garden-blush', label: 'Garden Blush', swatch: '#C49689', mode: 'light' },
    { id: 'heritage-pine', label: 'Heritage Pine', swatch: '#7E9282', mode: 'light' },
    { id: 'evening-manor', label: 'Evening Manor (Dark)', swatch: '#232820', mode: 'dark' },
  ],
};

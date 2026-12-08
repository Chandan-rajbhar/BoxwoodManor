import { useEffect } from 'react';
import { APP_CONFIG } from '../config';

const SCREEN_META = {
  splash: {
    title: 'Welcome — Boxwood Manor Living | Pendleton, SC',
    description: APP_CONFIG.subTagline,
    path: '/',
  },
  home: {
    title: 'Boxwood Manor Living — Wedding & Event Venue in Pendleton, SC',
    description:
      'Historic 1790s century-farm wedding and event venue near Greenville & Clemson, SC. Request a custom quote within 48 hours.',
    path: '/',
  },
  services: {
    title: 'Venue Services — Boxwood Manor Living',
    description:
      'Explore all 7 event & wedding spaces at Boxwood Manor: Century Farm Venue, Destination Wedding, Wedding Venue, Family Reunion, Family Gathering, Event Venue, and Baby Shower.',
    path: '/services',
  },
  'service-detail': {
    title: 'Venue Details — Boxwood Manor Living',
    description: 'View estate photos, facilities, guest highlights, and request a custom quote.',
    path: '/services',
  },
  gallery: {
    title: 'Estate Photo Gallery — Boxwood Manor Living',
    description: 'Browse weddings, English boxwood gardens, 1790s farmhouse interiors, and celebrations.',
    path: '/gallery',
  },
  book: {
    title: 'Book Your Event & Request a Quote — Boxwood Manor Living',
    description: 'Submit an event inquiry or schedule a venue tour. Miss Annette responds within 48 hours.',
    path: '/book',
  },
  about: {
    title: 'About & Heritage Story — Boxwood Manor Living',
    description: 'Discover six generations of 1790s farm heritage, Miss Annette Buchanan, and our family team.',
    path: '/boxwood-manor',
  },
  calendar: {
    title: 'Availability Calendar — Boxwood Manor Living',
    description: 'Check open, held, and booked dates for weddings and special events.',
    path: '/availability',
  },
  tour: {
    title: 'Schedule a Venue Tour — Boxwood Manor Living',
    description: 'Pick a date and time slot for a 45-minute estate tour in Pendleton, SC.',
    path: '/tour',
  },
  testimonials: {
    title: 'Guest Testimonials — Boxwood Manor Living',
    description: 'Read 5-star reviews from couples and families hosted at Boxwood Manor.',
    path: '/testimonials',
  },
  blog: {
    title: 'Wedding & Event Journal — Boxwood Manor Living',
    description: 'Planning tips, intimate celebration guides, and Upstate SC venue stories.',
    path: '/blog',
  },
  'blog-detail': {
    title: 'Journal Story — Boxwood Manor Living',
    description: 'Wedding and event planning insights from Boxwood Manor in Pendleton, SC.',
    path: '/blog',
  },
  contact: {
    title: 'Contact & Directions — Boxwood Manor Living',
    description: 'Visit 1790 Boxwood Mnr, Pendleton, SC 29670 or call 864-934-7280.',
    path: '/contact-us',
  },
  faq: {
    title: 'Frequently Asked Questions — Boxwood Manor Living',
    description: 'Answers about guest capacity, catering, outside vendors, parking, and policies.',
    path: '/faq',
  },
  favorites: {
    title: 'Saved Favorites — Boxwood Manor Living',
    description: 'Your saved venue spaces and gallery inspiration photos.',
    path: '/favorites',
  },
  notifications: {
    title: 'Inquiry Updates & Alerts — Boxwood Manor Living',
    description: 'Track submitted inquiries, venue tours, and estate notifications.',
    path: '/notifications',
  },
  more: {
    title: 'Explore Boxwood Manor — Estate Directory',
    description: 'Access our heritage story, calendar, tours, journal, FAQ, and contact details.',
    path: '/more',
  },
};

/**
 * Dynamically updates document title, meta description, and canonical link for SEO.
 */
export function useDocumentMeta(screen, overrideTitle) {
  useEffect(() => {
    const meta = SCREEN_META[screen] || SCREEN_META.home;
    document.title = overrideTitle ? `${overrideTitle} — Boxwood Manor Living` : meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://boxwoodmanorliving.com${meta.path}`);
    }
  }, [screen, overrideTitle]);
}

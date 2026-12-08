/**
 * Backend / API-ready service module for Boxwood Manor Living.
 *
 * When VITE_API_BASE_URL is configured (e.g. https://api.boxwoodmanorliving.com or http://localhost:4000),
 * requests are dispatched to:
 *   - POST /api/inquiries
 *   - POST /api/tours
 *   - GET  /api/availability?month=YYYY-MM
 *   - POST /api/newsletter
 *
 * When running frontend-only without a backend server, calls resolve cleanly via simulated
 * network latency and return realistic confirmation payloads including simulated email receipts.
 */

import { STATIC_BOOKED_DATES, STATIC_HELD_DATES } from '../data/mockData';

const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '';

const delay = (ms = 650) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(errText || `Request failed (${response.status})`);
  }
  return response.json();
}

/**
 * Fetch available, held, and booked dates for a given YYYY-MM month.
 */
export async function fetchAvailability(year, monthIndex) {
  const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
  if (API_BASE) {
    return requestJson(`/api/availability?month=${encodeURIComponent(monthKey)}`);
  }

  await delay(280);

  // Merge static dates with locally booked tours/inquiries from localStorage
  let localHeld = [];
  try {
    const savedInquiries = JSON.parse(localStorage.getItem('bm_inquiries') || '[]');
    localHeld = savedInquiries.map((i) => i.eventDate).filter(Boolean);
  } catch {
    localHeld = [];
  }

  return {
    month: monthKey,
    bookedDates: STATIC_BOOKED_DATES.filter((d) => d.startsWith(monthKey)),
    heldDates: Array.from(new Set([...STATIC_HELD_DATES, ...localHeld])).filter((d) =>
      d.startsWith(monthKey)
    ),
  };
}

/**
 * Submit a multi-step booking inquiry.
 * Triggers confirmation email to the guest and notification email to boxwoodmanor@gmail.com.
 */
export async function submitInquiry(payload) {
  // Honeypot anti-spam check
  if (payload.websiteTrap && payload.websiteTrap.trim().length > 0) {
    throw new Error('Spam check failed.');
  }

  const record = {
    id: `INQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'Received · Quote Pending (48h)',
    ...payload,
  };

  if (API_BASE) {
    return requestJson('/api/inquiries', {
      method: 'POST',
      body: JSON.stringify(record),
    });
  }

  await delay(750);

  return {
    ok: true,
    inquiry: record,
    emails: {
      guestConfirmation: {
        to: payload.email,
        subject: `We received your Boxwood Manor inquiry (${record.id})`,
        message: `Thank you, ${payload.fullName}! Miss Annette has received your ${payload.eventType} inquiry for ${payload.eventDate} (${payload.guestCount} guests). We'll respond within 48 hours with a custom quote.`,
      },
      venueNotification: {
        to: 'boxwoodmanor@gmail.com',
        subject: `New ${payload.eventType} Inquiry — ${payload.fullName} (${payload.eventDate})`,
      },
    },
  };
}

/**
 * Schedule an estate tour at 1790 Boxwood Mnr, Pendleton, SC.
 */
export async function scheduleTour(payload) {
  const tour = {
    id: `TOUR-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'Confirmed',
    ...payload,
  };

  if (API_BASE) {
    return requestJson('/api/tours', {
      method: 'POST',
      body: JSON.stringify(tour),
    });
  }

  await delay(600);

  return {
    ok: true,
    tour,
    confirmationEmail: {
      to: payload.email,
      subject: `Venue Tour Confirmed — Boxwood Manor (${payload.date} at ${payload.timeSlot})`,
    },
  };
}

/**
 * Subscribe to the Boxwood Manor seasonal newsletter.
 */
export async function subscribeNewsletter(email) {
  if (API_BASE) {
    return requestJson('/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  await delay(450);

  return {
    ok: true,
    email,
    subscribedAt: new Date().toISOString(),
  };
}

/**
 * Optimistic-ready favorites sync endpoint.
 */
export async function syncFavorite({ bucket, id, saved }) {
  if (API_BASE) {
    return requestJson('/api/favorites', {
      method: 'POST',
      body: JSON.stringify({ bucket, id, saved }),
    });
  }
  await delay(120);
  return { ok: true, bucket, id, saved };
}

/**
 * Optimistic-ready notifications read-state sync endpoint.
 */
export async function syncNotificationsRead() {
  if (API_BASE) {
    return requestJson('/api/notifications/read-all', {
      method: 'POST',
    });
  }
  await delay(120);
  return { ok: true };
}

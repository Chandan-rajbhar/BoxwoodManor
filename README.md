# Boxwood Manor Living — Wedding & Event Venue App

Mobile-first wedding & event venue booking application for **Boxwood Manor Living** (1790 Boxwood Mnr, Pendleton, SC 29670), crafted from the Stitch *Boxwood Manor Living* design system and authentic estate photography & copy from [boxwoodmanorliving.com](https://boxwoodmanorliving.com/).

## Setup & Run Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the local development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

3. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## Project Structure

- `src/config.js` — Single source of truth for brand name, address, phone, email, social links, booking SLA, and theme presets.
- `src/theme.css` & `tailwind.config.js` — Semantic CSS variables (`--color-bg`, `--color-surface`, `--color-hero`, `--color-primary`, `--color-ink`, `--color-muted`, `--color-border`, etc.), invisible scrollbars across all scrollers, mobile-first `#app-shell`, and desktop `390×844` phone bezel preview.
- `src/data/mockData.js` — JSON data for hero slides, 7 services, About/Team/Miss Annette, 16 gallery photos, testimonials, 5 blog posts, FAQ items, and availability dates.
- `src/hooks/` — `useAppShell.js` (`--app-h` + `--frame-scale`) and `useLocalStorage.js`.
- `src/services/api.js` — Backend-ready API client (`submitInquiry`, `scheduleTour`, `fetchAvailability`, `subscribeNewsletter`).
- `src/components/` — `Header`, `BottomNav`, `BottomSheet` (portal modal), `ContactSheet`, `ThemeSheet`, `SafeImage`, `Button`, `Badge`, `Skeleton`, `ToastContainer`.
- `src/screens/` — All 16 screen modules (Splash Onboarding, Home, Services, Service Detail, Booking Inquiry, Availability Calendar, Tour Scheduling, About/Miss Annette/Team, Gallery + Lightbox, Testimonials, Blog + Detail, Contact & Location, FAQ, Favorites, Notifications, More).
- `public/assets/images/` — Local static photography & logos downloaded from `boxwoodmanorliving.com`.

---

## Connecting Booking & Tour Forms to Email or a Database

The frontend submits all forms through `src/services/api.js`. By default (when `VITE_API_BASE_URL` is unset), it runs in interactive demo mode with simulated email receipts and `localStorage` persistence.

To connect a live backend (Node/Express, Next.js Route Handlers, or Supabase Edge Functions):

1. Create a `.env` file in the project root:
   ```env
   VITE_API_BASE_URL=https://your-api-domain.com
   ```

2. Implement these JSON REST endpoints on your server:
   - `POST /api/inquiries` — Validates payload, inserts into your database (PostgreSQL / Supabase / Firestore), sends confirmation email to `payload.email` and notification email to `boxwoodmanor@gmail.com` via **Resend**, **SendGrid**, or **Nodemailer**, and returns `{ ok: true, inquiry, emails }`.
   - `POST /api/tours` — Saves scheduled tour date/time slot and sends calendar confirmation email.
   - `GET /api/availability?month=YYYY-MM` — Queries booked & held dates from your database and returns `{ month, bookedDates: string[], heldDates: string[] }`.
   - `POST /api/newsletter` — Adds subscriber email to your mailing list (e.g., Mailchimp, ConvertKit, or Resend Audiences).

3. For production spam protection, pair the built-in honeypot field (`websiteTrap`) with a server-verified **Google reCAPTCHA v3** or **Cloudflare Turnstile** token passed in `submitInquiry`.

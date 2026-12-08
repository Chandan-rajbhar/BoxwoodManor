import React, { useState } from 'react';
import { APP_CONFIG } from '../config';
import { NewsletterBox } from '../components/molecules/NewsletterBox';
import { Button } from '../components/ui/Button';
import { Input } from '../components/atoms/Input';

const MORE_LINKS = [
  {
    id: 'about',
    title: 'About & Heritage',
    subtitle: '1790s story, Miss Annette & our family team',
    icon: 'history_edu',
  },
  {
    id: 'calendar',
    title: 'Availability Calendar',
    subtitle: 'Browse open, held & booked dates',
    icon: 'calendar_month',
  },
  {
    id: 'tour',
    title: 'Schedule a Venue Tour',
    subtitle: 'Pick a date & time slot to walk the gardens',
    icon: 'event_available',
  },
  {
    id: 'testimonials',
    title: 'Guest Testimonials',
    subtitle: '4.9 ★ reviews from couples & families',
    icon: 'star',
  },
  {
    id: 'blog',
    title: 'Wedding & Event Journal',
    subtitle: 'Planning guides & Upstate SC stories',
    icon: 'article',
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    subtitle: 'Capacity, catering, vendors, parking & policies',
    icon: 'help',
  },
  {
    id: 'contact',
    title: 'Contact & Location',
    subtitle: '1790 Boxwood Mnr, Pendleton, SC · Directions',
    icon: 'location_on',
  },
  {
    id: 'favorites',
    title: 'Saved Favorites',
    subtitle: 'Your saved venue spaces & gallery photos',
    icon: 'favorite',
  },
  {
    id: 'notifications',
    title: 'Inquiry Status & Alerts',
    subtitle: 'Track submitted quotes, tours & reminders',
    icon: 'notifications',
  },
];

export function MoreScreen({
  onNavigate,
  onOpenThemeSheet,
  favoritesCount,
  unreadNotificationsCount,
  userProfile,
  onUpdateProfile,
  onLogout,
  onToast,
}) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(userProfile?.name || 'Mariam');
  const [draftEmail, setDraftEmail] = useState(
    userProfile?.email || 'guest@boxwoodmanorliving.com'
  );

  const initials = (userProfile?.name || 'M')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const name = draftName.trim();
    const email = draftEmail.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      onToast('Please enter a valid name and email address.', 'error');
      return;
    }
    onUpdateProfile({
      ...userProfile,
      name,
      email,
    });
    setEditingProfile(false);
    onToast('Profile updated');
  };

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      {/* Guest Profile Section */}
      <section
        aria-label="Guest profile"
        className="rounded-xl bg-surface p-4 shadow-card border border-border/50 space-y-3"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-full bg-primary text-on-primary font-headline text-headline-sm font-semibold flex items-center justify-center shrink-0 shadow-soft">
              {initials}
            </div>
            <div className="min-w-0">
              <h2 className="font-headline text-headline-sm text-primary-dark truncate">
                {userProfile?.name || 'Mariam'}
              </h2>
              <p className="text-body-sm text-muted truncate">
                {userProfile?.email || 'guest@boxwoodmanorliving.com'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraftName(userProfile?.name || 'Mariam');
              setDraftEmail(userProfile?.email || 'guest@boxwoodmanorliving.com');
              setEditingProfile((prev) => !prev);
            }}
            aria-expanded={editingProfile}
            className="h-9 px-3 rounded-full bg-surface-container text-primary-dark text-label-sm font-semibold hover:bg-border shrink-0"
          >
            {editingProfile ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {editingProfile && (
          <form onSubmit={handleSaveProfile} className="pt-3 border-t border-border/60 space-y-2.5">
            <Input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Full name"
              aria-label="Profile name"
              className="!h-10"
            />
            <Input
              type="email"
              value={draftEmail}
              onChange={(e) => setDraftEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Profile email"
              className="!h-10"
            />
            <Button type="submit" size="sm" className="w-full">
              Save Profile
            </Button>
          </form>
        )}
      </section>

      {/* Quick Theme & Brand Card */}
      <div className="rounded-xl bg-surface p-4 shadow-card border border-border/50 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/assets/images/logo.png"
            alt="Boxwood Manor"
            className="w-11 h-11 object-contain shrink-0"
          />
          <div className="min-w-0">
            <h2 className="font-headline text-headline-sm text-primary-dark truncate">
              {APP_CONFIG.brandFullName}
            </h2>
            <p className="text-body-sm text-muted truncate">{APP_CONFIG.address.full}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenThemeSheet}
          aria-label="Switch color theme"
          className="h-9 px-3 rounded-full bg-surface-container text-primary-dark text-label-sm font-semibold hover:bg-border shrink-0"
        >
          Theme
        </button>
      </div>

      {/* Navigation Directory */}
      <nav
        aria-label="Estate directory"
        className="rounded-xl bg-surface shadow-card border border-border/50 divide-y divide-border/60 overflow-hidden"
      >
        {MORE_LINKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="w-full p-3.5 flex items-center justify-between gap-3 hover:bg-bg/70 transition-colors text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-full bg-surface-container text-primary-dark flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div className="min-w-0">
                <p className="text-label-lg font-semibold text-ink truncate">{item.title}</p>
                <p className="text-body-sm text-muted truncate">{item.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {item.id === 'favorites' && favoritesCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-rose/15 text-rose text-[11px] font-semibold">
                  {favoritesCount}
                </span>
              )}
              {item.id === 'notifications' && unreadNotificationsCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary text-[11px] font-semibold">
                  {unreadNotificationsCount}
                </span>
              )}
              <span className="material-symbols-outlined text-muted text-[18px]" aria-hidden="true">
                chevron_right
              </span>
            </div>
          </button>
        ))}
      </nav>

      {/* Shared Newsletter Card */}
      <NewsletterBox
        compact
        title="Newsletter Signup"
        description="Receive seasonal open-house dates, quilt trail events, and kiln firings."
        onToast={onToast}
      />

      {/* Logout Button */}
      <Button
        type="button"
        variant="outline"
        size="md"
        onClick={onLogout}
        className="w-full !text-rose !border-rose/40 hover:!bg-rose/10"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          logout
        </span>
        <span>Log out</span>
      </Button>

      <p className="text-center text-[11px] text-muted pt-1">{APP_CONFIG.copyright}</p>
    </div>
  );
}

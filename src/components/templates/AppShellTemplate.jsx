import React, { Suspense } from 'react';
import { Header } from '../layout/Header';
import { BottomNav } from '../layout/BottomNav';
import { ContactSheet } from '../sheets/ContactSheet';
import { ThemeSheet } from '../sheets/ThemeSheet';
import { ToastContainer } from '../ui/ToastContainer';
import { ErrorBoundary } from '../organisms/ErrorBoundary';
import { ScreenSkeleton } from '../ui/Skeleton';

/**
 * Shared Application Shell Template handling:
 * - Desktop top bar + centered 390x844 phone bezel / full-screen mobile viewport
 * - Skip-to-content accessibility link
 * - Sticky Header, scrollable <main> with invisible scrollbars, BottomNav
 * - ErrorBoundary + Suspense fallback + Portal Sheets + Toasts
 */
export function AppShellTemplate({
  screen,
  canGoBack,
  navProgressKey,
  showHeader,
  showBottomNav,
  activeBottomTab,
  mainBottomPadding,
  theme,
  onChangeTheme,
  favoritesCount,
  unreadNotificationsCount,
  contactSheetOpen,
  themeSheetOpen,
  toasts,
  onNavigate,
  onBack,
  onOpenContact,
  onCloseContact,
  onCloseTheme,
  onDismissToast,
  children,
}) {
  return (
    <div className="desktop-stage">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary-dark focus:text-on-primary-dark focus:shadow-card"
      >
        Skip to main content
      </a>

      <div className="phone-bezel">
        <div className="phone-screen-wrap">
          <div id="app-shell" className="flex flex-col">
            {showHeader && (
              <Header
                screen={screen}
                canGoBack={canGoBack}
                onBack={onBack}
                onNavigate={onNavigate}
                favoritesCount={favoritesCount}
                unreadNotificationsCount={unreadNotificationsCount}
                onOpenContact={onOpenContact}
              />
            )}

            <main
              id="main-content"
              key={navProgressKey}
              tabIndex={-1}
              className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar focus:outline-none ${
                showHeader ? mainBottomPadding : ''
              }`}
            >
              <ErrorBoundary onHome={() => onNavigate('home')}>
                <Suspense fallback={<ScreenSkeleton />}>{children}</Suspense>
              </ErrorBoundary>
            </main>

            {showBottomNav && (
              <BottomNav activeTab={activeBottomTab} onSelectTab={onNavigate} />
            )}

            <ContactSheet
              open={contactSheetOpen}
              onClose={onCloseContact}
              onNavigate={onNavigate}
            />
            <ThemeSheet
              open={themeSheetOpen}
              onClose={onCloseTheme}
              currentTheme={theme}
              onChangeTheme={onChangeTheme}
            />
            <ToastContainer toasts={toasts} onDismiss={onDismissToast} />
          </div>
        </div>
      </div>
    </div>
  );
}

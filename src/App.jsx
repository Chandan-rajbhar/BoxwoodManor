import React, { lazy } from 'react';
import { useAppShell } from './hooks/useAppShell';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { useAppContext } from './context/AppContext';
import { AppShellTemplate } from './components/templates/AppShellTemplate';

import { SplashOnboardingScreen } from './screens/SplashOnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';

// Route-based code splitting with React.lazy() for secondary & heavy screens
const ServicesScreen = lazy(() =>
  import('./screens/ServicesScreen').then((m) => ({ default: m.ServicesScreen }))
);
const ServiceDetailScreen = lazy(() =>
  import('./screens/ServiceDetailScreen').then((m) => ({ default: m.ServiceDetailScreen }))
);
const BookingInquiryScreen = lazy(() =>
  import('./screens/BookingInquiryScreen').then((m) => ({ default: m.BookingInquiryScreen }))
);
const AboutScreen = lazy(() =>
  import('./screens/AboutScreen').then((m) => ({ default: m.AboutScreen }))
);
const GalleryScreen = lazy(() =>
  import('./screens/GalleryScreen').then((m) => ({ default: m.GalleryScreen }))
);
const TestimonialsScreen = lazy(() =>
  import('./screens/TestimonialsScreen').then((m) => ({ default: m.TestimonialsScreen }))
);
const BlogScreen = lazy(() =>
  import('./screens/BlogScreen').then((m) => ({ default: m.BlogScreen }))
);
const BlogDetailScreen = lazy(() =>
  import('./screens/BlogDetailScreen').then((m) => ({ default: m.BlogDetailScreen }))
);
const AvailabilityCalendarScreen = lazy(() =>
  import('./screens/AvailabilityCalendarScreen').then((m) => ({
    default: m.AvailabilityCalendarScreen,
  }))
);
const TourSchedulingScreen = lazy(() =>
  import('./screens/TourSchedulingScreen').then((m) => ({ default: m.TourSchedulingScreen }))
);
const ContactLocationScreen = lazy(() =>
  import('./screens/ContactLocationScreen').then((m) => ({ default: m.ContactLocationScreen }))
);
const FaqScreen = lazy(() =>
  import('./screens/FaqScreen').then((m) => ({ default: m.FaqScreen }))
);
const FavoritesScreen = lazy(() =>
  import('./screens/FavoritesScreen').then((m) => ({ default: m.FavoritesScreen }))
);
const NotificationsScreen = lazy(() =>
  import('./screens/NotificationsScreen').then((m) => ({ default: m.NotificationsScreen }))
);
const MoreScreen = lazy(() =>
  import('./screens/MoreScreen').then((m) => ({ default: m.MoreScreen }))
);
const NotFoundScreen = lazy(() =>
  import('./screens/NotFoundScreen').then((m) => ({ default: m.NotFoundScreen }))
);

const ROOT_TABS = new Set(['home', 'services', 'gallery', 'book', 'more']);
const FOCUSED_FLOW_SCREENS = new Set(['splash', 'service-detail']);

export default function App() {
  useAppShell();

  const {
    theme,
    setTheme,
    favorites,
    favoritesCount,
    toggleFavorite,
    inquiries,
    saveInquiry,
    saveTour,
    notifications,
    unreadNotificationsCount,
    markAllNotificationsRead,
    pushEnabled,
    setPushEnabled,
    userProfile,
    setUserProfile,
    logout,
    navState,
    navigate,
    goBack,
    completeOnboarding,
    toasts,
    showToast,
    dismissToast,
    contactSheetOpen,
    setContactSheetOpen,
    themeSheetOpen,
    setThemeSheetOpen,
  } = useAppContext();

  const { screen, history, routeParams, navProgressKey } = navState;
  useDocumentMeta(screen);

  const anySheetOpen = contactSheetOpen || themeSheetOpen;
  const showBottomNav = !FOCUSED_FLOW_SCREENS.has(screen) && !anySheetOpen;
  const showHeader = !FOCUSED_FLOW_SCREENS.has(screen);

  const activeBottomTab = ROOT_TABS.has(screen)
    ? screen
    : screen === 'service-detail'
    ? 'services'
    : 'more';

  const mainBottomPadding = showBottomNav ? 'pb-14' : 'pb-0';

  const renderScreen = () => {
    switch (screen) {
      case 'splash':
        return (
          <SplashOnboardingScreen
            onComplete={() => completeOnboarding('home')}
            onBookDirect={() => completeOnboarding('book')}
          />
        );
      case 'home':
        return (
          <HomeScreen
            onNavigate={navigate}
            onSelectService={(serviceId) => navigate('service-detail', { serviceId })}
            onSelectBlog={(postId) => navigate('blog-detail', { postId })}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onToast={showToast}
          />
        );
      case 'services':
        return (
          <ServicesScreen
            onSelectService={(serviceId) => navigate('service-detail', { serviceId })}
            onBookService={(serviceTitle) => navigate('book', { prefillService: serviceTitle })}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        );
      case 'service-detail':
        return (
          <ServiceDetailScreen
            serviceId={routeParams.serviceId}
            onBack={goBack}
            onBookService={(serviceTitle) => navigate('book', { prefillService: serviceTitle })}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onOpenContact={() => setContactSheetOpen(true)}
            onToast={showToast}
          />
        );
      case 'gallery':
        return <GalleryScreen favorites={favorites} onToggleFavorite={toggleFavorite} />;
      case 'book':
        return (
          <BookingInquiryScreen
            prefillDate={routeParams.prefillDate}
            prefillService={routeParams.prefillService}
            inquiries={inquiries}
            onSaveInquiry={saveInquiry}
            onOpenCalendar={() => navigate('calendar')}
            onToast={showToast}
          />
        );
      case 'about':
        return <AboutScreen onNavigate={navigate} />;
      case 'testimonials':
        return <TestimonialsScreen onNavigate={navigate} />;
      case 'blog':
        return <BlogScreen onSelectBlog={(postId) => navigate('blog-detail', { postId })} />;
      case 'blog-detail':
        return (
          <BlogDetailScreen
            postId={routeParams.postId}
            onSelectBlog={(postId) => navigate('blog-detail', { postId })}
            onNavigate={navigate}
            onToast={showToast}
          />
        );
      case 'calendar':
        return (
          <AvailabilityCalendarScreen
            onSelectDateForBooking={(dateIso) => navigate('book', { prefillDate: dateIso })}
          />
        );
      case 'tour':
        return <TourSchedulingScreen onSaveTour={saveTour} onToast={showToast} />;
      case 'contact':
        return <ContactLocationScreen onNavigate={navigate} />;
      case 'faq':
        return <FaqScreen onNavigate={navigate} />;
      case 'favorites':
        return (
          <FavoritesScreen
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectService={(serviceId) => navigate('service-detail', { serviceId })}
            onNavigate={navigate}
          />
        );
      case 'notifications':
        return (
          <NotificationsScreen
            notifications={notifications}
            pushEnabled={pushEnabled}
            onTogglePush={setPushEnabled}
            onMarkAllRead={markAllNotificationsRead}
            onNavigate={navigate}
            onToast={showToast}
          />
        );
      case 'more':
        return (
          <MoreScreen
            onNavigate={navigate}
            onOpenThemeSheet={() => setThemeSheetOpen(true)}
            favoritesCount={favoritesCount}
            unreadNotificationsCount={unreadNotificationsCount}
            userProfile={userProfile}
            onUpdateProfile={setUserProfile}
            onLogout={logout}
            onToast={showToast}
          />
        );
      default:
        return (
          <NotFoundScreen
            onHome={() => navigate('home')}
            onServices={() => navigate('services')}
          />
        );
    }
  };

  return (
    <AppShellTemplate
      screen={screen}
      canGoBack={history.length > 0}
      navProgressKey={navProgressKey}
      showHeader={showHeader}
      showBottomNav={showBottomNav}
      activeBottomTab={activeBottomTab}
      mainBottomPadding={mainBottomPadding}
      theme={theme}
      onChangeTheme={setTheme}
      favoritesCount={favoritesCount}
      unreadNotificationsCount={unreadNotificationsCount}
      contactSheetOpen={contactSheetOpen}
      themeSheetOpen={themeSheetOpen}
      toasts={toasts}
      onNavigate={navigate}
      onBack={goBack}
      onOpenContact={() => setContactSheetOpen(true)}
      onCloseContact={() => setContactSheetOpen(false)}
      onCloseTheme={() => setThemeSheetOpen(false)}
      onDismissToast={dismissToast}
    >
      {renderScreen()}
    </AppShellTemplate>
  );
}

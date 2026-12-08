import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { INITIAL_NOTIFICATIONS } from '../data/mockData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  useFavoriteMutation,
  useNotificationsReadMutation,
} from '../hooks/useEstateQueries';

const ROOT_TABS = new Set(['home', 'services', 'gallery', 'book', 'more']);
const KNOWN_SCREENS = new Set([
  'splash',
  'home',
  'services',
  'service-detail',
  'gallery',
  'book',
  'about',
  'testimonials',
  'blog',
  'blog-detail',
  'calendar',
  'tour',
  'contact',
  'faq',
  'favorites',
  'notifications',
  'more',
]);

function uiReducer(state, action) {
  switch (action.type) {
    case 'NAVIGATE': {
      const { nextScreen, params = {} } = action;
      if (ROOT_TABS.has(nextScreen) || nextScreen === 'splash') {
        return {
          ...state,
          nav: {
            screen: nextScreen,
            history: [],
            routeParams: params,
            navProgressKey: state.nav.navProgressKey + 1,
          },
        };
      }
      return {
        ...state,
        nav: {
          screen: nextScreen,
          history: [
            ...state.nav.history,
            { screen: state.nav.screen, routeParams: state.nav.routeParams },
          ],
          routeParams: params,
          navProgressKey: state.nav.navProgressKey + 1,
        },
      };
    }
    case 'GO_BACK': {
      if (state.nav.history.length === 0) {
        return {
          ...state,
          nav: {
            screen: 'home',
            history: [],
            routeParams: {},
            navProgressKey: state.nav.navProgressKey + 1,
          },
        };
      }
      const target = state.nav.history[state.nav.history.length - 1];
      return {
        ...state,
        nav: {
          screen: target.screen,
          history: state.nav.history.slice(0, -1),
          routeParams: target.routeParams || {},
          navProgressKey: state.nav.navProgressKey + 1,
        },
      };
    }
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [...state.toasts, action.toast],
      };
    case 'DISMISS_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.id),
      };
    case 'SET_CONTACT_SHEET':
      return { ...state, contactSheetOpen: action.open };
    case 'SET_THEME_SHEET':
      return { ...state, themeSheetOpen: action.open };
    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('bm_theme', 'boxwood');
  const [hasOnboarded, setHasOnboarded] = useLocalStorage('bm_onboarded', false);
  const [favorites, setFavorites] = useLocalStorage('bm_favorites', {
    services: ['century-farm-venue'],
    photos: ['gal-1', 'gal-2'],
  });
  const [inquiries, setInquiries] = useLocalStorage('bm_inquiries', []);
  const [tours, setTours] = useLocalStorage('bm_tours', []);
  const [notifications, setNotifications] = useLocalStorage(
    'bm_notifications',
    INITIAL_NOTIFICATIONS
  );
  const [pushEnabled, setPushEnabled] = useLocalStorage('bm_push_enabled', false);
  const [userProfile, setUserProfile] = useLocalStorage('bm_profile', {
    name: 'Mariam',
    email: 'guest@boxwoodmanorliving.com',
    role: 'Event Guest',
  });

  const [ui, dispatch] = useReducer(uiReducer, {
    nav: {
      screen: hasOnboarded ? 'home' : 'splash',
      history: [],
      routeParams: {},
      navProgressKey: 0,
    },
    toasts: [],
    contactSheetOpen: false,
    themeSheetOpen: false,
  });

  const favoriteMutation = useFavoriteMutation();
  const notificationsReadMutation = useNotificationsReadMutation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = useCallback((message, type = 'success', icon) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    dispatch({ type: 'ADD_TOAST', toast: { id, message, type, icon } });
    setTimeout(() => {
      dispatch({ type: 'DISMISS_TOAST', id });
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    dispatch({ type: 'DISMISS_TOAST', id });
  }, []);

  const navigate = useCallback((nextScreen, params = {}) => {
    dispatch({ type: 'NAVIGATE', nextScreen, params });
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: 'GO_BACK' });
  }, []);

  const completeOnboarding = useCallback(
    (target = 'home') => {
      setHasOnboarded(true);
      navigate(target);
    },
    [setHasOnboarded, navigate]
  );

  const logout = useCallback(() => {
    setHasOnboarded(false);
    navigate('splash');
    showToast('You have been logged out.', 'success', 'logout');
  }, [setHasOnboarded, navigate, showToast]);

  /**
   * Optimistic UI favorite toggle with automatic rollback on sync failure.
   */
  const toggleFavorite = useCallback(
    (bucket, id, label) => {
      const prevFavorites = favorites;
      const list = prevFavorites[bucket] || [];
      const exists = list.includes(id);
      const nextList = exists ? list.filter((x) => x !== id) : [...list, id];

      setFavorites({ ...prevFavorites, [bucket]: nextList });
      showToast(
        exists ? `Removed ${label} from favorites` : `Saved ${label} to favorites`,
        'success',
        'favorite'
      );

      favoriteMutation.mutate(
        { bucket, id, saved: !exists },
        {
          onError: () => {
            setFavorites(prevFavorites);
            showToast('Could not save favorite. Reverted change.', 'error');
          },
        }
      );
    },
    [favorites, setFavorites, showToast, favoriteMutation]
  );

  /**
   * Optimistic UI mark-all-notifications-read with automatic rollback on failure.
   */
  const markAllNotificationsRead = useCallback(() => {
    const prev = notifications;
    setNotifications(prev.map((n) => ({ ...n, read: true })));
    notificationsReadMutation.mutate(undefined, {
      onError: () => {
        setNotifications(prev);
        showToast('Could not update notification status.', 'error');
      },
    });
  }, [notifications, setNotifications, notificationsReadMutation, showToast]);

  const saveInquiry = useCallback(
    (inquiry) => {
      setInquiries((prev) => [inquiry, ...prev]);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: `Quote Request Received (${inquiry.id})`,
          body: `Thank you! Miss Annette received your ${inquiry.eventType} inquiry for ${inquiry.eventDate}. Expect a custom quote within 48 hours.`,
          time: 'Just now',
          read: false,
          type: 'inquiry',
        },
        ...prev,
      ]);
    },
    [setInquiries, setNotifications]
  );

  const saveTour = useCallback(
    (tour) => {
      setTours((prev) => [tour, ...prev]);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: `Venue Tour Confirmed (${tour.id})`,
          body: `Your 45-minute estate walk-through is set for ${tour.date} at ${tour.timeSlot}.`,
          time: 'Just now',
          read: false,
          type: 'tour',
        },
        ...prev,
      ]);
    },
    [setTours, setNotifications]
  );

  const setContactSheetOpen = useCallback(
    (open) => dispatch({ type: 'SET_CONTACT_SHEET', open }),
    []
  );
  const setThemeSheetOpen = useCallback(
    (open) => dispatch({ type: 'SET_THEME_SHEET', open }),
    []
  );

  const favoritesCount = favorites.services.length + favorites.photos.length;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      favorites,
      favoritesCount,
      toggleFavorite,
      inquiries,
      saveInquiry,
      tours,
      saveTour,
      notifications,
      unreadNotificationsCount,
      markAllNotificationsRead,
      pushEnabled,
      setPushEnabled,
      userProfile,
      setUserProfile,
      logout,
      navState: ui.nav,
      isKnownScreen: KNOWN_SCREENS.has(ui.nav.screen),
      navigate,
      goBack,
      completeOnboarding,
      toasts: ui.toasts,
      showToast,
      dismissToast,
      contactSheetOpen: ui.contactSheetOpen,
      setContactSheetOpen,
      themeSheetOpen: ui.themeSheetOpen,
      setThemeSheetOpen,
    }),
    [
      theme,
      setTheme,
      favorites,
      favoritesCount,
      toggleFavorite,
      inquiries,
      saveInquiry,
      tours,
      saveTour,
      notifications,
      unreadNotificationsCount,
      markAllNotificationsRead,
      pushEnabled,
      setPushEnabled,
      userProfile,
      setUserProfile,
      logout,
      ui.nav,
      ui.toasts,
      ui.contactSheetOpen,
      ui.themeSheetOpen,
      navigate,
      goBack,
      completeOnboarding,
      showToast,
      dismissToast,
      setContactSheetOpen,
      setThemeSheetOpen,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}

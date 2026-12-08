import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchAvailability,
  submitInquiry,
  scheduleTour,
  subscribeNewsletter,
  syncFavorite,
  syncNotificationsRead,
} from '../services/api';

/**
 * Cached monthly estate availability query with retry & background refresh.
 */
export function useAvailabilityQuery(year, monthIndex) {
  return useQuery({
    queryKey: ['availability', year, monthIndex],
    queryFn: () => fetchAvailability(year, monthIndex),
    staleTime: 60 * 1000,
    retry: 2,
  });
}

/**
 * Booking inquiry mutation; invalidates availability cache upon success.
 */
export function useSubmitInquiryMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: submitInquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availability'] });
    },
  });
}

/**
 * Venue tour scheduling mutation.
 */
export function useScheduleTourMutation() {
  return useMutation({
    mutationFn: scheduleTour,
  });
}

/**
 * Newsletter subscription mutation.
 */
export function useSubscribeNewsletterMutation() {
  return useMutation({
    mutationFn: subscribeNewsletter,
  });
}

/**
 * Optimistic favorite sync mutation.
 */
export function useFavoriteMutation() {
  return useMutation({
    mutationFn: syncFavorite,
  });
}

/**
 * Optimistic mark-notifications-read mutation.
 */
export function useNotificationsReadMutation() {
  return useMutation({
    mutationFn: syncNotificationsRead,
  });
}

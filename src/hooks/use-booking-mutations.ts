import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query-keys';
import {
  createBooking,
  updateBooking,
  deleteBooking,
} from '@/lib/services/supabase-service';
import type { Database } from '@/lib/supabase';
import type { BookingStatus } from '@/lib/types';

// Hook for creating a booking
export const useCreateBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (booking: Database['public']['Tables']['bookings']['Insert']) =>
      createBooking(booking),
    onSuccess: (newBooking) => {
      // Invalidate and refetch service providers to update availability
      void queryClient.invalidateQueries({
        queryKey: queryKeys.serviceProviders.all,
      });

      // Invalidate bookings list
      void queryClient.invalidateQueries({
        queryKey: queryKeys.bookings.all,
      });

      // Add the new booking to cache
      void queryClient.setQueryData(
        queryKeys.bookings.detail(newBooking.id),
        newBooking
      );
    },
    onError: error => {
      console.error('Failed to create booking:', error);
    },
  });
};

// Hook for updating booking
export const useUpdateBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      updates,
    }: {
      id: string;
      updates: Database['public']['Tables']['bookings']['Update'];
    }) => updateBooking(id, updates),
    onSuccess: (updatedBooking) => {
      // Invalidate booking-related queries
      void queryClient.invalidateQueries({
        queryKey: queryKeys.bookings.all,
      });

      // Update the booking in cache
      void queryClient.setQueryData(
        queryKeys.bookings.detail(updatedBooking.id),
        updatedBooking
      );
    },
    onError: error => {
      console.error('Failed to update booking:', error);
    },
  });
};

// Hook for updating booking status
export const useUpdateBookingStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: BookingStatus }) =>
      updateBooking(id, { status }),
    onSuccess: (updatedBooking) => {
      // Invalidate booking-related queries
      void queryClient.invalidateQueries({
        queryKey: queryKeys.bookings.all,
      });

      // Update the booking in cache
      void queryClient.setQueryData(
        queryKeys.bookings.detail(updatedBooking.id),
        updatedBooking
      );
    },
    onError: error => {
      console.error('Failed to update booking status:', error);
    },
  });
};

// Hook for deleting booking
export const useDeleteBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteBooking(id),
    onSuccess: (_, deletedId) => {
      // Remove from cache
      void queryClient.removeQueries({
        queryKey: queryKeys.bookings.detail(deletedId),
      });

      // Invalidate bookings list
      void queryClient.invalidateQueries({
        queryKey: queryKeys.bookings.all,
      });
    },
    onError: error => {
      console.error('Failed to delete booking:', error);
    },
  });
};

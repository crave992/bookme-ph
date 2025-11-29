import { useQuery } from '@tanstack/react-query';

import { fetchBookings, fetchBooking } from '@/lib/services/supabase-service';
import { queryKeys } from '@/lib/query-keys';

interface UseBookingsProps {
  userId?: string;
  enabled?: boolean;
}

export const useBookings = ({
  userId,
  enabled = true,
}: UseBookingsProps = {}) => {
  return useQuery({
    queryKey: queryKeys.bookings.list(userId),
    queryFn: () => fetchBookings(userId),
    enabled,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useBooking = (id: string) => {
  return useQuery({
    queryKey: queryKeys.bookings.detail(id),
    queryFn: () => fetchBooking(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};


/**
 * Hooks Index
 * Centralized exports for all React Query hooks
 */

// Service Data Hooks
export {
  useServiceProviders,
  useServiceCategories,
  useServiceProvider,
  useSearchServiceProviders,
  useInvalidateServiceProviders,
} from './use-service-data';

// Booking Hooks
export {
  useBookings,
  useBooking,
} from './use-bookings';

export {
  useCreateBooking,
  useUpdateBooking,
  useUpdateBookingStatus,
  useDeleteBooking,
} from './use-booking-mutations';

// Authentication Hooks
export {
  useAuth,
  useSession,
  useSignIn,
  useSignUp,
  useSignOut,
} from './use-auth';

// Admin Hooks
export { useAdminStats } from './use-admin-stats';


import { SearchFilters } from '@/lib/types';

// Query Keys Factory
export const queryKeys = {
  // Service Providers
  serviceProviders: {
    all: ['serviceProviders'] as const,
    lists: () => [...queryKeys.serviceProviders.all, 'list'] as const,
    list: (filters?: SearchFilters, limit?: number) =>
      [...queryKeys.serviceProviders.lists(), { filters, limit }] as const,
    details: () => [...queryKeys.serviceProviders.all, 'detail'] as const,
    detail: (id: string) =>
      [...queryKeys.serviceProviders.details(), id] as const,
  },

  // Service Categories
  serviceCategories: {
    all: ['serviceCategories'] as const,
    lists: () => [...queryKeys.serviceCategories.all, 'list'] as const,
  },

  // Service Types
  serviceTypes: {
    all: ['serviceTypes'] as const,
    lists: () => [...queryKeys.serviceTypes.all, 'list'] as const,
  },

  // Bookings
  bookings: {
    all: ['bookings'] as const,
    lists: () => [...queryKeys.bookings.all, 'list'] as const,
    list: (userId?: string) =>
      [...queryKeys.bookings.lists(), { userId }] as const,
    details: () => [...queryKeys.bookings.all, 'detail'] as const,
    detail: (id: string) =>
      [...queryKeys.bookings.details(), id] as const,
  },

  // Users
  users: {
    all: ['users'] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string) =>
      [...queryKeys.users.details(), id] as const,
    current: ['users', 'current'] as const,
  },

  // Auth
  auth: {
    all: ['auth'] as const,
    user: ['auth', 'user'] as const,
    session: ['auth', 'session'] as const,
  },

  // Search
  search: {
    all: ['search'] as const,
    providers: (query: string, filters?: SearchFilters) =>
      [...queryKeys.search.all, 'providers', { query, filters }] as const,
  },
} as const;

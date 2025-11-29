import { useQuery, useQueryClient } from '@tanstack/react-query';

import {
  fetchServiceCategories,
  fetchServiceProvider,
  fetchServiceProviders,
  searchServiceProviders,
} from '@/lib/services/supabase-service';
import { queryKeys } from '@/lib/query-keys';
import { SearchFilters } from '@/lib/types';

interface UseServiceProvidersProps {
  filters?: SearchFilters;
  limit?: number;
  enabled?: boolean;
}

export const useServiceProviders = ({
  filters,
  limit,
  enabled = true,
}: UseServiceProvidersProps = {}) => {
  return useQuery({
    queryKey: queryKeys.serviceProviders.list(filters, limit),
    queryFn: () => fetchServiceProviders(filters, limit),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};

export const useServiceCategories = () => {
  return useQuery({
    queryKey: queryKeys.serviceCategories.lists(),
    queryFn: fetchServiceCategories,
    staleTime: 10 * 60 * 1000, // 10 minutes (categories don't change often)
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
};

export const useServiceProvider = (id: string) => {
  return useQuery({
    queryKey: queryKeys.serviceProviders.detail(id),
    queryFn: () => fetchServiceProvider(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useSearchServiceProviders = (
  query: string,
  filters?: SearchFilters
) => {
  return useQuery({
    queryKey: queryKeys.search.providers(query, filters),
    queryFn: () => searchServiceProviders(query, filters),
    enabled: !!query.trim(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Utility hook for invalidating queries
export const useInvalidateServiceProviders = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.serviceProviders.all,
      }),
    invalidateList: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.serviceProviders.lists(),
      }),
    invalidateDetail: (id: string) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.serviceProviders.detail(id),
      }),
    invalidateCategories: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.serviceCategories.all,
      }),
  };
};

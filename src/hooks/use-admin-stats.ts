import { useQuery } from '@tanstack/react-query';

import { fetchAdminStats } from '@/lib/services/admin-service';
import { queryKeys } from '@/lib/query-keys';

export const useAdminStats = () => {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: fetchAdminStats,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
};


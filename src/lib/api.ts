/**
 * @deprecated This file is kept for backward compatibility.
 * Please use hooks from @/hooks or services from @/lib/services/supabase-service
 * 
 * This file now re-exports from the Supabase service layer.
 */

export {
  fetchServiceProviders,
  fetchServiceProvider,
  fetchServiceCategories,
  searchServiceProviders,
} from '@/lib/services/supabase-service';

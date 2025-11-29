/**
 * Supabase Service Layer
 * Provides typed functions for interacting with Supabase database
 */

import { supabase } from '@/lib/supabase';
import type {
  Booking,
  ServiceCategory,
  ServiceProvider,
  ServiceType,
  User,
} from '@/lib/types';
import type { Database } from '@/lib/supabase';
import type { SearchFilters } from '@/lib/types';

type ServiceProviderRow = Database['public']['Tables']['service_providers']['Row'];
type BookingRow = Database['public']['Tables']['bookings']['Row'];

// Transform database row to ServiceCategory
function transformServiceCategory(row: {
  id: string;
  name: string;
  icon: string;
  color: string;
}): ServiceCategory {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    color: row.color,
  };
}

// Transform database row to ServiceType
function transformServiceType(row: {
  id: string;
  category_id: string;
  name: string;
  icon: string;
  description: string | null;
  service_categories?: {
    id: string;
    name: string;
    icon: string;
    color: string;
  };
}): ServiceType {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    description: row.description || '',
    category: row.service_categories
      ? transformServiceCategory(row.service_categories)
      : {
          id: row.category_id,
          name: '',
          icon: '',
          color: '',
        },
  };
}

// Transform database row to User
function transformUser(row: Database['public']['Tables']['users']['Row']): User {
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    phone: row.phone || undefined,
    avatar: row.avatar || undefined,
    role: row.role,
    isActive: row.is_active,
    emailVerified: row.email_verified,
    lastLogin: row.last_login || undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// Transform database row to ServiceProvider
function transformServiceProvider(
  row: ServiceProviderRow & {
    users?: Database['public']['Tables']['users']['Row'];
    service_types?: {
      id: string;
      category_id: string;
      name: string;
      icon: string;
      description: string | null;
      service_categories?: {
        id: string;
        name: string;
        icon: string;
        color: string;
      };
    };
  }
): ServiceProvider {
  const user = row.users ? transformUser(row.users) : ({} as User);
  const serviceType = row.service_types
    ? transformServiceType(row.service_types)
    : ({} as ServiceType);

  return {
    id: row.id,
    userId: row.user_id,
    user,
    serviceType,
    title: row.title,
    description: row.description,
    hourlyRate: Number(row.hourly_rate),
    rating: Number(row.rating),
    reviewCount: row.review_count,
    location: row.location as {
      address: string;
      city: string;
      state: string;
      zipCode: string;
      latitude?: number;
      longitude?: number;
    },
    images: row.images || [],
    isVerified: row.is_verified,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    availability: [], // TODO: Add availability table if needed
  };
}

// Transform database row to Booking
function transformBooking(
  row: BookingRow & {
    service_providers?: ServiceProviderRow & {
      users?: Database['public']['Tables']['users']['Row'];
      service_types?: {
        id: string;
        category_id: string;
        name: string;
        icon: string;
        description: string | null;
        service_categories?: {
          id: string;
          name: string;
          icon: string;
          color: string;
        };
      };
    };
  }
): Booking {
  const serviceProvider = row.service_providers
    ? transformServiceProvider(row.service_providers)
    : ({} as ServiceProvider);

  return {
    id: row.id,
    userId: row.user_id,
    serviceProviderId: row.service_provider_id,
    serviceProvider,
    date: row.date,
    startTime: row.start_time,
    endTime: row.end_time,
    duration: row.duration,
    totalPrice: Number(row.total_price),
    status: row.status as Booking['status'],
    notes: row.notes || undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// Service Categories
export async function fetchServiceCategories(): Promise<ServiceCategory[]> {
  const { data, error } = await supabase
    .from('service_categories')
    .select('*')
    .order('name');

  if (error) {
    throw new Error(`Failed to fetch service categories: ${error.message}`);
  }

  return (data || []).map(transformServiceCategory);
}

// Service Types
export async function fetchServiceTypes(): Promise<ServiceType[]> {
  const { data, error } = await supabase
    .from('service_types')
    .select(
      `
      *,
      service_categories (*)
    `
    )
    .order('name');

  if (error) {
    throw new Error(`Failed to fetch service types: ${error.message}`);
  }

  return (data || []).map(transformServiceType);
}

// Service Providers
export async function fetchServiceProviders(
  filters?: SearchFilters,
  limit?: number
): Promise<ServiceProvider[]> {
  const client = supabase;

  let query = supabase
    .from('service_providers')
    .select(
      `
      *,
      users (*),
      service_types (
        *,
        service_categories (*)
      )
    `
    )
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  // Apply filters
  if (filters?.serviceType) {
    query = query.eq('service_type_id', filters.serviceType);
  }

  if (filters?.priceRange) {
    query = query.gte('hourly_rate', filters.priceRange.min);
    if (filters.priceRange.max !== Infinity) {
      query = query.lte('hourly_rate', filters.priceRange.max);
    }
  }

  if (filters?.rating) {
    query = query.gte('rating', filters.rating);
  }

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Failed to fetch service providers: ${error.message}`);
  }

  // Apply location filter in memory (PostgreSQL JSONB filtering is complex)
  let providers = (data || []).map(transformServiceProvider);

  if (filters?.location) {
    const locationLower = filters.location.toLowerCase();
    providers = providers.filter(
      provider =>
        provider.location.city.toLowerCase().includes(locationLower) ||
        provider.location.state.toLowerCase().includes(locationLower) ||
        provider.location.address.toLowerCase().includes(locationLower)
    );
  }

  return providers;
}

export async function fetchServiceProvider(
  id: string
): Promise<ServiceProvider | null> {
  const { data, error } = await supabase
    .from('service_providers')
    .select(
      `
      *,
      users (*),
      service_types (
        *,
        service_categories (*)
      )
    `
    )
    .eq('id', id)
    .eq('is_active', true)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return null; // Not found
    }
    throw new Error(`Failed to fetch service provider: ${error.message}`);
  }

  return data ? transformServiceProvider(data) : null;
}

export async function searchServiceProviders(
  searchQuery: string,
  filters?: SearchFilters
): Promise<ServiceProvider[]> {
  let supabaseQuery = supabase
    .from('service_providers')
    .select(
      `
      *,
      users (*),
      service_types (
        *,
        service_categories (*)
      )
    `
    )
    .eq('is_active', true);

  // Text search on title and description
  if (searchQuery) {
    supabaseQuery = supabaseQuery.or(
      `title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
    );
  }

  // Apply other filters
  if (filters?.serviceType) {
    supabaseQuery = supabaseQuery.eq('service_type_id', filters.serviceType);
  }

  if (filters?.priceRange) {
    supabaseQuery = supabaseQuery.gte('hourly_rate', filters.priceRange.min);
    if (filters.priceRange.max !== Infinity) {
      supabaseQuery = supabaseQuery.lte('hourly_rate', filters.priceRange.max);
    }
  }

  if (filters?.rating) {
    supabaseQuery = supabaseQuery.gte('rating', filters.rating);
  }

  const { data, error } = await supabaseQuery;

  if (error) {
    throw new Error(`Failed to search service providers: ${error.message}`);
  }

  // Apply location filter in memory
  let providers = (data || []).map(transformServiceProvider);

  if (filters?.location) {
    const locationLower = filters.location.toLowerCase();
    providers = providers.filter(
      provider =>
        provider.location.city.toLowerCase().includes(locationLower) ||
        provider.location.state.toLowerCase().includes(locationLower) ||
        provider.location.address.toLowerCase().includes(locationLower)
    );
  }

  return providers;
}

// Bookings
export async function fetchBookings(
  userId?: string
): Promise<Booking[]> {
  const client = supabase;

  let query = supabase
    .from('bookings')
    .select(
      `
      *,
      service_providers (
        *,
        users (*),
        service_types (
          *,
          service_categories (*)
        )
      )
    `
    )
    .order('created_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Failed to fetch bookings: ${error.message}`);
  }

  return (data || []).map(transformBooking);
}

export async function fetchBooking(id: string): Promise<Booking | null> {
  const { data, error } = await supabase
    .from('bookings')
    .select(
      `
      *,
      service_providers (
        *,
        users (*),
        service_types (
          *,
          service_categories (*)
        )
      )
    `
    )
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return null; // Not found
    }
    throw new Error(`Failed to fetch booking: ${error.message}`);
  }

  return data ? transformBooking(data) : null;
}

export async function createBooking(
  booking: Database['public']['Tables']['bookings']['Insert']
): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert({
      ...booking,
      status: booking.status || 'pending',
    })
    .select(
      `
      *,
      service_providers (
        *,
        users (*),
        service_types (
          *,
          service_categories (*)
        )
      )
    `
    )
    .single();

  if (error) {
    throw new Error(`Failed to create booking: ${error.message}`);
  }

  if (!data) {
    throw new Error('Failed to create booking: No data returned');
  }

  return transformBooking(data);
}

export async function updateBooking(
  id: string,
  updates: Database['public']['Tables']['bookings']['Update']
): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .update(updates)
    .eq('id', id)
    .select(
      `
      *,
      service_providers (
        *,
        users (*),
        service_types (
          *,
          service_categories (*)
        )
      )
    `
    )
    .single();

  if (error) {
    throw new Error(`Failed to update booking: ${error.message}`);
  }

  if (!data) {
    throw new Error('Failed to update booking: No data returned');
  }

  return transformBooking(data);
}

export async function deleteBooking(id: string): Promise<void> {
  const client = supabase;

  const { error } = await supabase.from('bookings').delete().eq('id', id);

  if (error) {
    throw new Error(`Failed to delete booking: ${error.message}`);
  }
}


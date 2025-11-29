/**
 * Admin Service Layer
 * Provides functions for admin dashboard statistics
 */

import { supabase } from '@/lib/supabase';

export interface AdminStats {
  totalUsers: number;
  totalServiceProviders: number;
  totalBookings: number;
  totalRevenue: number;
}

export async function fetchAdminStats(): Promise<AdminStats> {
  // Fetch all stats in parallel
  const [usersResult, providersResult, bookingsResult] = await Promise.all([
    supabase.from('users').select('id', { count: 'exact', head: true }),
    supabase
      .from('service_providers')
      .select('id', { count: 'exact', head: true })
      .eq('is_active', true),
    supabase.from('bookings').select('id', { count: 'exact', head: true }),
  ]);

  // Calculate total revenue from bookings
  const { data: bookingsData } = await supabase
    .from('bookings')
    .select('total_price')
    .in('status', ['confirmed', 'completed']);

  const totalRevenue =
    bookingsData?.reduce((sum, booking) => sum + Number(booking.total_price), 0) || 0;

  return {
    totalUsers: usersResult.count || 0,
    totalServiceProviders: providersResult.count || 0,
    totalBookings: bookingsResult.count || 0,
    totalRevenue,
  };
}


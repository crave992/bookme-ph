import { redirect } from 'next/navigation';

import { DashboardContent } from '@/components/pages/dashboard/dashboard-content';
import { authService } from '@/lib/auth';

export const metadata = {
  title: 'Dashboard - BookMe.Ph',
  description: 'Your BookMe.Ph dashboard',
};

export default async function DashboardPage() {
  // Check authentication (server-side)
  const user = await authService.getCurrentUser();

  if (!user) {
    redirect('/login?redirectTo=/dashboard');
  }

  // Pass user to client component which uses hooks for data fetching
  return <DashboardContent user={user} />;
}

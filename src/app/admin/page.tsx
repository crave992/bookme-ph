import { redirect } from 'next/navigation';

import { AdminDashboard } from '@/components/pages/admin/admin-dashboard';
import { AdminHeader } from '@/components/pages/admin/admin-header';
import { authService } from '@/lib/auth';

export const metadata = {
  title: 'Admin Dashboard - BookMe.Ph',
  description: 'Admin dashboard for managing BookMe.Ph platform',
};

export default async function AdminPage() {
  // Check authentication and authorization
  const user = await authService.getCurrentUser();

  if (!user) {
    redirect('/login?redirectTo=/admin');
  }

  if (!['admin', 'manager', 'superadmin'].includes(user.role)) {
    redirect('/unauthorized');
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <AdminHeader user={user} />
      <AdminDashboard />
    </div>
  );
}

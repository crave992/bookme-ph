import { User, UserRole } from '@/lib/types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@bookme.ph',
    firstName: 'Admin',
    lastName: 'User',
    phone: '+63 912 345 6789',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'admin',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-15T10:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    email: 'superadmin@bookme.ph',
    firstName: 'Super',
    lastName: 'Admin',
    phone: '+63 912 345 6790',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'superadmin',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-15T09:15:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T09:15:00Z',
  },
  {
    id: '3',
    email: 'manager@bookme.ph',
    firstName: 'Manager',
    lastName: 'User',
    phone: '+63 912 345 6791',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'manager',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-15T08:45:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T08:45:00Z',
  },
  {
    id: '4',
    email: 'provider@bookme.ph',
    firstName: 'Service',
    lastName: 'Provider',
    phone: '+63 912 345 6792',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-15T07:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T07:30:00Z',
  },
  {
    id: '5',
    email: 'user@bookme.ph',
    firstName: 'Regular',
    lastName: 'User',
    phone: '+63 912 345 6793',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-15T06:20:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T06:20:00Z',
  },
  {
    id: '6',
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    phone: '+63 912 345 6794',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-14T15:30:00Z',
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-14T15:30:00Z',
  },
  {
    id: '7',
    email: 'jane.smith@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    phone: '+63 912 345 6795',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-14T14:15:00Z',
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-14T14:15:00Z',
  },
  {
    id: '8',
    email: 'mike.wilson@example.com',
    firstName: 'Mike',
    lastName: 'Wilson',
    phone: '+63 912 345 6796',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    isActive: true,
    emailVerified: false,
    lastLogin: '2024-01-13T12:00:00Z',
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: '2024-01-13T12:00:00Z',
  },
  {
    id: '9',
    email: 'sarah.johnson@example.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    phone: '+63 912 345 6797',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'provider',
    isActive: true,
    emailVerified: true,
    lastLogin: '2024-01-13T10:30:00Z',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-13T10:30:00Z',
  },
  {
    id: '10',
    email: 'david.brown@example.com',
    firstName: 'David',
    lastName: 'Brown',
    phone: '+63 912 345 6798',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    isActive: false,
    emailVerified: true,
    lastLogin: '2024-01-10T16:45:00Z',
    createdAt: '2024-01-06T00:00:00Z',
    updatedAt: '2024-01-10T16:45:00Z',
  },
];

// Helper function to get users by role
export const getUsersByRole = (role: UserRole): User[] => {
  return mockUsers.filter(user => user.role === role);
};

// Helper function to get active users
export const getActiveUsers = (): User[] => {
  return mockUsers.filter(user => user.isActive);
};

// Helper function to get user by ID
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

// Helper function to get user by email
export const getUserByEmail = (email: string): User | undefined => {
  return mockUsers.find(user => user.email === email);
};

// Helper function to get user statistics
export const getUserStats = () => {
  const totalUsers = mockUsers.length;
  const activeUsers = mockUsers.filter(user => user.isActive).length;
  const verifiedUsers = mockUsers.filter(user => user.emailVerified).length;
  
  const roleStats = mockUsers.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {} as Record<UserRole, number>);

  return {
    totalUsers,
    activeUsers,
    verifiedUsers,
    roleStats,
  };
};

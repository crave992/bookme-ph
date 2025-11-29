import { z } from 'zod';

// User role enum
export const userRoleSchema = z.enum(['user', 'admin', 'manager', 'superadmin', 'provider']);

// User schemas
export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
  avatar: z.string().url().optional(),
  role: userRoleSchema,
  isActive: z.boolean(),
  emailVerified: z.boolean(),
  lastLogin: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

export const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
  role: userRoleSchema.optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const authUserSchema = userSchema.extend({
  accessToken: z.string().optional(),
  refreshToken: z.string().optional(),
});

export const authResponseSchema = z.object({
  user: authUserSchema.nullable(),
  error: z.string().nullable(),
  message: z.string().optional(),
});

export const createUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateUserSchema = createUserSchema.partial();

// Service Provider schemas
export const serviceTypeSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Service name is required'),
  category: z.string().min(1, 'Category is required'),
  icon: z.string().min(1, 'Icon is required'),
  description: z.string().min(1, 'Description is required'),
});

export const serviceCategorySchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Category name is required'),
  icon: z.string().min(1, 'Icon is required'),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format'),
});

export const availabilitySchema = z.object({
  id: z.string().uuid(),
  dayOfWeek: z.number().min(0).max(6),
  startTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
  endTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
  isAvailable: z.boolean(),
});

export const locationSchema = z.object({
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  zipCode: z.string().min(1, 'ZIP code is required'),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export const serviceProviderSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  serviceType: serviceTypeSchema,
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  hourlyRate: z.number().min(0, 'Hourly rate must be positive'),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().min(0),
  availability: z.array(availabilitySchema),
  location: locationSchema,
  images: z.array(z.string().url()),
  isVerified: z.boolean(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createServiceProviderSchema = serviceProviderSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
});

// Booking schemas
export const bookingStatusSchema = z.enum([
  'pending',
  'confirmed',
  'in-progress',
  'completed',
  'cancelled',
]);

export const bookingSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  serviceProviderId: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  startTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
  endTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
  duration: z.number().min(0.5, 'Duration must be at least 30 minutes'),
  totalPrice: z.number().min(0, 'Total price must be positive'),
  status: bookingStatusSchema,
  notes: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createBookingSchema = bookingSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
});

// Review schemas
export const reviewSchema = z.object({
  id: z.string().uuid(),
  bookingId: z.string().uuid(),
  userId: z.string().uuid(),
  serviceProviderId: z.string().uuid(),
  rating: z.number().min(1).max(5),
  comment: z.string().min(1, 'Comment is required'),
  createdAt: z.string(),
});

export const createReviewSchema = reviewSchema.omit({
  id: true,
  userId: true,
  createdAt: true,
});

// Search filters schema
export const searchFiltersSchema = z.object({
  serviceType: z.string().optional(),
  location: z.string().optional(),
  priceRange: z
    .object({
      min: z.number().min(0),
      max: z.number().min(0),
    })
    .optional(),
  rating: z.number().min(0).max(5).optional(),
  availability: z
    .object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
      time: z
        .string()
        .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
    })
    .optional(),
});

// API Response schema
export const apiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    data: dataSchema,
    error: z.string().optional(),
    message: z.string().optional(),
  });

// Type exports
export type UserRole = z.infer<typeof userRoleSchema>;
export type User = z.infer<typeof userSchema>;
export type AuthUser = z.infer<typeof authUserSchema>;
export type LoginCredentials = z.infer<typeof loginSchema>;
export type SignupCredentials = z.infer<typeof signupSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
export type ServiceType = z.infer<typeof serviceTypeSchema>;
export type ServiceCategory = z.infer<typeof serviceCategorySchema>;
export type Availability = z.infer<typeof availabilitySchema>;
export type Location = z.infer<typeof locationSchema>;
export type ServiceProvider = z.infer<typeof serviceProviderSchema>;
export type CreateServiceProvider = z.infer<typeof createServiceProviderSchema>;
export type BookingStatus = z.infer<typeof bookingStatusSchema>;
export type Booking = z.infer<typeof bookingSchema>;
export type CreateBooking = z.infer<typeof createBookingSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type CreateReview = z.infer<typeof createReviewSchema>;
export type SearchFilters = z.infer<typeof searchFiltersSchema>;
export type ApiResponse<T> = {
  data: T;
  error?: string;
  message?: string;
};

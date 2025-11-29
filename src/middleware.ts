import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { UserRole } from '@/lib/types';

// Supabase Emulator configuration
const isEmulator = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR === 'true';
const supabaseUrl = isEmulator
  ? process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_URL ?? 'http://localhost:54321'
  : process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://your-project.supabase.co';
const supabaseAnonKey = isEmulator
  ? process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY ??
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'
  : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'your-anon-key';

// Define protected routes and their required roles
const protectedRoutes = {
  '/admin': ['admin', 'manager', 'superadmin'],
  '/admin/users': ['admin', 'superadmin'],
  '/admin/settings': ['superadmin'],
  '/provider': ['provider', 'admin', 'manager', 'superadmin'],
  '/dashboard': ['user', 'admin', 'manager', 'superadmin', 'provider'],
} as const;

// Define public routes that don't require authentication
const publicRoutes = [
  '/',
  '/login',
  '/signup',
  '/auth/callback',
  '/forgot-password',
  '/reset-password',
] as const;

// Check if user has required role
const hasRequiredRole = (userRole: UserRole, requiredRoles: readonly UserRole[]): boolean => {
  return requiredRoles.includes(userRole);
};

// Check if route is protected
const isProtectedRoute = (pathname: string): boolean => {
  return Object.keys(protectedRoutes).some(route => 
    pathname.startsWith(route)
  );
};

// Check if route is public
const isPublicRoute = (pathname: string): boolean => {
  return publicRoutes.some(route => pathname === route);
};

// Get required roles for a route
const getRequiredRoles = (pathname: string): readonly UserRole[] | null => {
  for (const [route, roles] of Object.entries(protectedRoutes)) {
    if (pathname.startsWith(route)) {
      return roles;
    }
  }
  return null;
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Skip middleware for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') ||
    pathname.startsWith('/favicon')
  ) {
    return NextResponse.next();
  }

  // Create response object early to handle cookies
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Create Supabase client for middleware with cookie handling
  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  // Allow public routes (but still refresh session)
  if (isPublicRoute(pathname)) {
    // Refresh session for public routes too
    await supabase.auth.getUser();
    return response;
  }

  try {
    // Refresh session if needed and get current user
    // This will automatically refresh the session if it's expired
    const { data: { user }, error } = await supabase.auth.getUser();
    
    // If no user and trying to access protected route, redirect to login
    if (!user || error) {
      if (isProtectedRoute(pathname)) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirectTo', pathname);
        return NextResponse.redirect(loginUrl);
      }
      return response;
    }

    // Get user profile with role
    const { data: userProfile, error: profileError } = await supabase
      .from('users')
      .select('role, is_active')
      .eq('id', user.id)
      .single();

    // If user profile not found or user is inactive, redirect to login
    if (profileError || !userProfile?.is_active) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirectTo', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Check if route is protected and user has required role
    if (isProtectedRoute(pathname)) {
      const requiredRoles = getRequiredRoles(pathname);
      
      if (requiredRoles && userProfile?.role && !hasRequiredRole(userProfile.role as UserRole, requiredRoles)) {
        // User doesn't have required role, redirect to unauthorized page
        return NextResponse.redirect(new URL('/unauthorized', request.url));
      }
    }

    // User is authenticated and authorized, continue with response that includes updated cookies
    return response;
    
  } catch (error) {
    console.error('Middleware error:', error);
    
    // On error, redirect to login for protected routes
    if (isProtectedRoute(pathname)) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirectTo', pathname);
      return NextResponse.redirect(loginUrl);
    }
    
    return response;
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};

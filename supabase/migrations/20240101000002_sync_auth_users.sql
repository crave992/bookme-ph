-- Migration to sync users from public.users to auth.users
-- This creates helper functions for syncing users to Supabase Auth

-- Enable pgcrypto extension for password hashing
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Function to create an auth user (used by sync script)
-- This function uses Supabase's internal auth functions
CREATE OR REPLACE FUNCTION create_auth_user(
  p_user_id UUID,
  p_email TEXT,
  p_password TEXT,
  p_email_confirmed BOOLEAN DEFAULT false,
  p_user_metadata JSONB DEFAULT '{}'::jsonb
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id UUID;
  v_encrypted_password TEXT;
  v_normalized_email TEXT;
BEGIN
  -- Normalize email
  v_normalized_email := LOWER(TRIM(p_email));
  
  -- Check if user already exists by ID or email
  SELECT id INTO v_user_id 
  FROM auth.users 
  WHERE id = p_user_id OR email = v_normalized_email;
  
  IF v_user_id IS NOT NULL THEN
    RETURN v_user_id;
  END IF;
  
  -- Hash the password using Supabase's method (bcrypt)
  -- Note: Supabase uses bcrypt with cost factor 10
  v_encrypted_password := crypt(p_password, gen_salt('bf', 10));
  
  -- Insert into auth.users with minimal required fields
  -- Let all other fields use their defaults to avoid schema issues
  -- Note: Password hashing via crypt() may not work for login - users may need password reset
  INSERT INTO auth.users (
    id,
    instance_id,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    aud,
    role
  ) VALUES (
    p_user_id,
    COALESCE(
      (SELECT id FROM auth.instances LIMIT 1),
      '00000000-0000-0000-0000-000000000000'::UUID
    ),
    v_normalized_email,
    v_encrypted_password,
    CASE WHEN p_email_confirmed THEN NOW() ELSE NULL END,
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    p_user_metadata,
    'authenticated',
    'authenticated'
  )
  ON CONFLICT (id) DO NOTHING
  RETURNING id INTO v_user_id;
  
  RETURN v_user_id;
END;
$$;

-- Function to check if auth user exists
CREATE OR REPLACE FUNCTION check_auth_user(p_user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_exists BOOLEAN;
BEGIN
  SELECT EXISTS(SELECT 1 FROM auth.users WHERE id = p_user_id) INTO v_exists;
  RETURN v_exists;
END;
$$;

-- Function to insert user profile (bypasses RLS)
CREATE OR REPLACE FUNCTION insert_user_profile(
  p_id UUID,
  p_email TEXT,
  p_first_name TEXT,
  p_last_name TEXT,
  p_phone TEXT,
  p_avatar TEXT,
  p_role TEXT,
  p_is_active BOOLEAN DEFAULT true,
  p_email_verified BOOLEAN DEFAULT true
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.users (
    id, email, first_name, last_name, phone, avatar, role, is_active, email_verified
  ) VALUES (
    p_id, p_email, p_first_name, p_last_name, p_phone, p_avatar, p_role, p_is_active, p_email_verified
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    phone = EXCLUDED.phone,
    avatar = EXCLUDED.avatar,
    role = EXCLUDED.role,
    is_active = EXCLUDED.is_active,
    email_verified = EXCLUDED.email_verified;
  
  RETURN p_id;
END;
$$;

-- Function to insert service provider (bypasses RLS)
CREATE OR REPLACE FUNCTION insert_service_provider(
  p_id UUID,
  p_user_id UUID,
  p_service_type_id UUID,
  p_title TEXT,
  p_description TEXT,
  p_hourly_rate DECIMAL,
  p_rating DECIMAL,
  p_review_count INTEGER,
  p_location JSONB,
  p_images TEXT[],
  p_is_verified BOOLEAN DEFAULT true,
  p_is_active BOOLEAN DEFAULT true
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.service_providers (
    id, user_id, service_type_id, title, description, hourly_rate, rating, review_count, location, images, is_verified, is_active
  ) VALUES (
    p_id, p_user_id, p_service_type_id, p_title, p_description, p_hourly_rate, p_rating, p_review_count, p_location, p_images, p_is_verified, p_is_active
  )
  ON CONFLICT (id) DO UPDATE SET
    user_id = EXCLUDED.user_id,
    service_type_id = EXCLUDED.service_type_id,
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    hourly_rate = EXCLUDED.hourly_rate,
    rating = EXCLUDED.rating,
    review_count = EXCLUDED.review_count,
    location = EXCLUDED.location,
    images = EXCLUDED.images,
    is_verified = EXCLUDED.is_verified,
    is_active = EXCLUDED.is_active;
  
  RETURN p_id;
END;
$$;

-- Function to insert booking (bypasses RLS)
CREATE OR REPLACE FUNCTION insert_booking(
  p_user_id UUID,
  p_service_provider_id UUID,
  p_date DATE,
  p_start_time TIME,
  p_end_time TIME,
  p_duration INTEGER,
  p_total_price DECIMAL,
  p_status TEXT DEFAULT 'pending',
  p_notes TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_booking_id UUID;
BEGIN
  INSERT INTO public.bookings (
    user_id, service_provider_id, date, start_time, end_time, duration, total_price, status, notes
  ) VALUES (
    p_user_id, p_service_provider_id, p_date, p_start_time, p_end_time, p_duration, p_total_price, p_status, p_notes
  )
  RETURNING id INTO v_booking_id;
  
  RETURN v_booking_id;
END;
$$;


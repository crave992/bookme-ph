-- Seed data for BookMe.Ph application
-- This migration populates the database with initial test data
--
-- NOTE: Users are NOT inserted here - they are created via signup in Authentication first,
-- then their profiles are added to public.users by the setup script.
-- This ensures proper password hashing and authentication.

-- Insert service categories
INSERT INTO service_categories (id, name, icon, color) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'Childcare', '👶', '#FF6B6B'),
  ('550e8400-e29b-41d4-a716-446655440002', 'Beauty & Wellness', '💄', '#4ECDC4'),
  ('550e8400-e29b-41d4-a716-446655440003', 'Home Services', '🏠', '#45B7D1'),
  ('550e8400-e29b-41d4-a716-446655440004', 'Pet Care', '🐕', '#96CEB4'),
  ('550e8400-e29b-41d4-a716-446655440005', 'Tutoring', '📚', '#FFEAA7'),
  ('550e8400-e29b-41d4-a716-446655440006', 'Fitness', '💪', '#DDA0DD')
ON CONFLICT (id) DO NOTHING;

-- Insert service types
INSERT INTO service_types (id, category_id, name, icon, description) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Babysitting', '👶', 'Professional childcare services for your little ones'),
  ('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'Hair Styling', '💇‍♀️', 'Expert hair cutting, styling, and coloring services'),
  ('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'House Cleaning', '🧹', 'Thorough house cleaning and maintenance services'),
  ('660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 'Dog Walking', '🐕', 'Professional dog walking and pet care services'),
  ('660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', 'Math Tutoring', '📐', 'Expert math tutoring for all grade levels'),
  ('660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', 'Personal Training', '💪', 'Personal fitness training and workout guidance')
ON CONFLICT (id) DO NOTHING;

-- Users are NOT inserted here - they are created via Authentication signup first
-- The setup script (npm run supabase:setup) will:
--   1. Sign up users in Authentication (creates auth.users with proper password hashing)
--   2. Insert their profiles into public.users using the auth UUIDs
--   3. Then populate other tables (service_providers, bookings, etc.)

-- Service providers and bookings are NOT inserted here either
-- They are populated by the setup script after users are created
-- This ensures user_ids match the actual auth user UUIDs

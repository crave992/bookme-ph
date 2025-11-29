-- Enable Row Level Security (RLS) and create policies for API access
-- This allows authenticated users to access their own data and public data

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_types ENABLE ROW LEVEL SECURITY;

-- Users table policies
-- Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id);

-- Service providers can view user profiles (for bookings)
CREATE POLICY "Service providers can view user profiles"
  ON users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM service_providers sp
      WHERE sp.user_id = auth.uid()
      AND sp.is_active = true
    )
  );

-- Public read access for service categories and types (no auth needed)
CREATE POLICY "Service categories are publicly readable"
  ON service_categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Service types are publicly readable"
  ON service_types FOR SELECT
  TO anon, authenticated
  USING (true);

-- Service providers policies
-- Anyone can view active service providers
CREATE POLICY "Service providers are publicly viewable"
  ON service_providers FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Service providers can update their own profile
CREATE POLICY "Service providers can update own profile"
  ON service_providers FOR UPDATE
  USING (user_id = auth.uid());

-- Service providers can insert their own profile
CREATE POLICY "Service providers can create own profile"
  ON service_providers FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Bookings policies
-- Users can view their own bookings
CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  USING (user_id = auth.uid());

-- Users can create their own bookings
CREATE POLICY "Users can create own bookings"
  ON bookings FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can update their own bookings
CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  USING (user_id = auth.uid());

-- Service providers can view bookings for their services
CREATE POLICY "Service providers can view their bookings"
  ON bookings FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM service_providers sp
      WHERE sp.id = bookings.service_provider_id
      AND sp.user_id = auth.uid()
    )
  );

-- Service providers can update bookings for their services
CREATE POLICY "Service providers can update their bookings"
  ON bookings FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM service_providers sp
      WHERE sp.id = bookings.service_provider_id
      AND sp.user_id = auth.uid()
    )
  );

-- User sessions policies
-- Users can view their own sessions
CREATE POLICY "Users can view own sessions"
  ON user_sessions FOR SELECT
  USING (user_id = auth.uid());

-- Users can create their own sessions
CREATE POLICY "Users can create own sessions"
  ON user_sessions FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Users can delete their own sessions
CREATE POLICY "Users can delete own sessions"
  ON user_sessions FOR DELETE
  USING (user_id = auth.uid());


-- Allow service role to insert users (for seed data setup)
-- This is needed when creating user profiles via the setup script

CREATE POLICY "Service role can insert users"
ON users FOR INSERT
TO service_role
WITH CHECK (true);


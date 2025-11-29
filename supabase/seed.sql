-- This file runs AFTER all migrations
-- It's used to create auth users if they don't exist
-- Note: This is a fallback - the setup script creates auth users BEFORE migrations

-- The setup-database.js script creates auth users FIRST, then runs migrations
-- This seed.sql is a fallback in case migrations run without the setup script

-- We can't create auth users directly in SQL (password hashing issues)
-- So this file is mostly a placeholder
-- Use: npm run supabase:setup (creates auth users first, then runs migrations)

-- If you need to create auth users manually, use:
-- npm run supabase:seed:auth
-- Or create them in Supabase Studio: http://localhost:54323


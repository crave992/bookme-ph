/**
 * Script to create seed users by signing them up in Authentication,
 * then creating their profiles in public.users
 * 
 * This ensures:
 * - Users are properly authenticated (correct password hashing)
 * - public.users is just profile data, not for login
 * - UUIDs match between auth.users and public.users
 * 
 * Usage: node scripts/create-seed-users.js
 */

const { createClient } = require('@supabase/supabase-js');
const path = require('path');

// Try to load .env.local if dotenv is available (optional)
try {
  require('dotenv').config({ path: path.join(__dirname, '../.env.local') });
} catch {
  // dotenv not installed, use environment variables directly
}

const DEFAULT_PASSWORD = 'Password123!';

// Seed user data - these will be signed up in Authentication
const SEED_USERS = [
  {
    email: 'admin@bookme.ph',
    firstName: 'Super',
    lastName: 'Admin',
    phone: '+1-555-0000',
    role: 'superadmin',
    avatar: 'https://picsum.photos/150/150?random=0',
  },
  {
    email: 'sarah.johnson@email.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    phone: '+1-555-0123',
    role: 'user',
    avatar: 'https://picsum.photos/150/150?random=1',
  },
  {
    email: 'mike.chen@email.com',
    firstName: 'Mike',
    lastName: 'Chen',
    phone: '+1-555-0124',
    role: 'provider',
    avatar: 'https://picsum.photos/150/150?random=2',
  },
  {
    email: 'emma.davis@email.com',
    firstName: 'Emma',
    lastName: 'Davis',
    phone: '+1-555-0125',
    role: 'user',
    avatar: 'https://picsum.photos/150/150?random=3',
  },
  {
    email: 'alex.rodriguez@email.com',
    firstName: 'Alex',
    lastName: 'Rodriguez',
    phone: '+1-555-0126',
    role: 'provider',
    avatar: 'https://picsum.photos/150/150?random=4',
  },
  {
    email: 'lisa.wang@email.com',
    firstName: 'Lisa',
    lastName: 'Wang',
    phone: '+1-555-0127',
    role: 'user',
    avatar: 'https://picsum.photos/150/150?random=5',
  },
];

const isEmulator =
  process.env.NEXT_PUBLIC_SUPABASE_EMULATOR === 'true' ||
  !process.env.NEXT_PUBLIC_SUPABASE_URL;

const EMULATOR_URL = 'http://localhost:54321';
const EMULATOR_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';

let supabaseUrl;
let supabaseAnonKey;
let supabaseServiceKey;

if (isEmulator) {
  supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_URL || EMULATOR_URL;
  supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY || EMULATOR_ANON_KEY;
  supabaseServiceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_EMULATOR_SECRET_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY ||
    supabaseAnonKey;
} else {
  supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  supabaseServiceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceKey) {
  console.error('❌ Missing Supabase configuration');
  process.exit(1);
}

// Use service role for admin operations
// The service role key should bypass RLS automatically
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
  db: {
    schema: 'public',
  },
  global: {
    headers: {
      'apikey': supabaseServiceKey,
      'Authorization': `Bearer ${supabaseServiceKey}`,
    },
  },
});

async function createSeedUsers() {
  console.log('🔐 Creating seed users via Authentication signup...\n');
  console.log('   This approach:');
  console.log('   1. Signs up users in Authentication (proper password hashing) ✅');
  console.log('   2. Creates profiles in public.users (just user info, not for login) ✅');
  console.log('   3. UUIDs match automatically ✅\n');

  const createdUsers = [];
  let created = 0;
  let skipped = 0;
  let errors = 0;

  for (const user of SEED_USERS) {
    try {
      // Check if user already exists
      const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers();
      const existingUser = existingUsers?.users?.find(u => u.email === user.email);

      if (existingUser) {
        console.log(`⏭️  Skipping ${user.email} - already exists in auth.users`);
        
        // Check if profile exists in public.users
        const { data: profile } = await supabaseAdmin
          .from('users')
          .select('id')
          .eq('id', existingUser.id)
          .single();

        if (!profile) {
          // Create profile if it doesn't exist using RPC function
          const { error: profileError } = await supabaseAdmin.rpc('insert_user_profile', {
            p_id: existingUser.id,
            p_email: user.email,
            p_first_name: user.firstName,
            p_last_name: user.lastName,
            p_phone: user.phone,
            p_avatar: user.avatar,
            p_role: user.role,
            p_is_active: true,
            p_email_verified: true,
          });

          if (!profileError) {
            console.log(`   ✅ Created profile in public.users`);
            createdUsers.push({ ...user, id: existingUser.id });
          }
        } else {
          createdUsers.push({ ...user, id: existingUser.id });
        }
        
        skipped++;
        continue;
      }

      // Sign up user in Authentication (handles password correctly)
      const { data: signUpData, error: signUpError } = await supabaseAdmin.auth.signUp({
        email: user.email,
        password: DEFAULT_PASSWORD,
        options: {
          data: {
            first_name: user.firstName,
            last_name: user.lastName,
            full_name: `${user.firstName} ${user.lastName}`,
          },
          email_redirect_to: undefined,
        },
      });

      if (signUpError || !signUpData?.user) {
        throw signUpError || new Error('SignUp failed - no user returned');
      }

      const authUserId = signUpData.user.id;
      console.log(`✅ Signed up: ${user.email} (Auth ID: ${authUserId})`);

      // Create profile in public.users using the auth UUID
      // Use RPC function to bypass RLS
      const { error: profileError } = await supabaseAdmin.rpc(
        'insert_user_profile',
        {
          p_id: authUserId,
          p_email: user.email,
          p_first_name: user.firstName,
          p_last_name: user.lastName,
          p_phone: user.phone,
          p_avatar: user.avatar,
          p_role: user.role,
          p_is_active: true,
          p_email_verified: true,
        }
      );

      if (profileError) {
        throw new Error(`Failed to create profile: ${profileError.message}`);
      }

      console.log(`   ✅ Created profile in public.users`);
      createdUsers.push({ ...user, id: authUserId });
      created++;
    } catch (error) {
      console.error(`❌ Failed to create user ${user.email}: ${error.message}`);
      errors++;
    }
  }

  console.log('\n📊 Summary:');
  console.log(`   ✅ Created: ${created}`);
  console.log(`   ⏭️  Skipped: ${skipped}`);
  console.log(`   ❌ Errors: ${errors}`);

  if (createdUsers.length > 0) {
    console.log('\n🔑 Default password for all users: ' + DEFAULT_PASSWORD);
    console.log('\n📋 Created users (for reference in other seed data):');
    createdUsers.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.email} → ${user.id}`);
    });
  }

  return createdUsers;
}

if (require.main === module) {
  createSeedUsers()
    .then(() => {
      console.log('\n✨ Seed users created successfully!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Fatal error:', error.message);
      process.exit(1);
    });
}

module.exports = { createSeedUsers, SEED_USERS, DEFAULT_PASSWORD };


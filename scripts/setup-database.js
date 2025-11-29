/**
 * Automated database setup script
 * 
 * This script:
 * 1. Resets the database (drops all tables, runs migrations)
 * 2. Signs up users in Authentication (proper password hashing)
 * 3. Creates profiles in public.users (just user info, not for login)
 * 4. Populates other tables (service_providers, bookings, etc.)
 * 
 * This approach:
 * - Authentication handles login (auth.users)
 * - public.users is just profile data
 * - UUIDs match automatically
 * 
 * Usage: node scripts/setup-database.js
 */

const { execSync } = require('child_process');
const path = require('path');
const { createSeedUsers } = require('./create-seed-users');
const { createClient } = require('@supabase/supabase-js');

// Try to load .env.local if dotenv is available (optional)
try {
  require('dotenv').config({ path: require('path').join(__dirname, '../.env.local') });
} catch {
  // dotenv not installed, use environment variables directly
}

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

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Service providers and bookings data
  'emma.davis@email.com': {
    providerId: '880e8400-e29b-41d4-a716-446655440003',
    serviceTypeId: '660e8400-e29b-41d4-a716-446655440003',
  },
  'alex.rodriguez@email.com': {
    providerId: '880e8400-e29b-41d4-a716-446655440004',
    serviceTypeId: '660e8400-e29b-41d4-a716-446655440004',
  },
  'lisa.wang@email.com': {
    providerId: '880e8400-e29b-41d4-a716-446655440005',
    serviceTypeId: '660e8400-e29b-41d4-a716-446655440005',
  },
};

async function populateServiceProvidersAndBookings(createdUsers) {
  console.log('\n📊 Step 3: Populating service_providers and bookings...\n');

  // Create a map of email to user ID
  const emailToUserId = {};
  createdUsers.forEach(user => {
    emailToUserId[user.email] = user.id;
  });

  // Insert service providers
  const serviceProviders = [
    {
      id: '880e8400-e29b-41d4-a716-446655440001',
      userEmail: 'sarah.johnson@email.com',
      serviceTypeId: '660e8400-e29b-41d4-a716-446655440001',
      title: 'Experienced Babysitter',
      description: 'Professional babysitter with 5+ years of experience caring for children of all ages. CPR certified and background checked.',
      hourlyRate: 25.00,
      rating: 4.8,
      reviewCount: 127,
      location: { address: '123 Main St', city: 'San Francisco', state: 'CA', zipCode: '94102', latitude: 37.7749, longitude: -122.4194 },
      images: ['https://picsum.photos/400/300?random=10', 'https://picsum.photos/400/300?random=11'],
    },
    {
      id: '880e8400-e29b-41d4-a716-446655440002',
      userEmail: 'mike.chen@email.com',
      serviceTypeId: '660e8400-e29b-41d4-a716-446655440002',
      title: 'Professional Hair Stylist',
      description: 'Licensed hair stylist specializing in cuts, colors, and styling. 8+ years experience with modern techniques.',
      hourlyRate: 60.00,
      rating: 4.9,
      reviewCount: 89,
      location: { address: '456 Oak Ave', city: 'San Francisco', state: 'CA', zipCode: '94103', latitude: 37.7849, longitude: -122.4094 },
      images: ['https://picsum.photos/400/300?random=20', 'https://picsum.photos/400/300?random=21'],
    },
    {
      id: '880e8400-e29b-41d4-a716-446655440003',
      userEmail: 'emma.davis@email.com',
      serviceTypeId: '660e8400-e29b-41d4-a716-446655440003',
      title: 'House Cleaning Expert',
      description: 'Professional house cleaning services with eco-friendly products. Deep cleaning, regular maintenance, and organization.',
      hourlyRate: 35.00,
      rating: 4.7,
      reviewCount: 156,
      location: { address: '789 Pine St', city: 'San Francisco', state: 'CA', zipCode: '94104', latitude: 37.7949, longitude: -122.3994 },
      images: ['https://picsum.photos/400/300?random=30', 'https://picsum.photos/400/300?random=31'],
    },
    {
      id: '880e8400-e29b-41d4-a716-446655440004',
      userEmail: 'alex.rodriguez@email.com',
      serviceTypeId: '660e8400-e29b-41d4-a716-446655440004',
      title: 'Dog Walking Professional',
      description: 'Experienced dog walker and pet sitter. Certified in pet first aid and comfortable with all breeds and sizes.',
      hourlyRate: 20.00,
      rating: 4.9,
      reviewCount: 203,
      location: { address: '321 Elm St', city: 'San Francisco', state: 'CA', zipCode: '94105', latitude: 37.8049, longitude: -122.3894 },
      images: ['https://picsum.photos/400/300?random=40', 'https://picsum.photos/400/300?random=41'],
    },
  ];

  let providersCreated = 0;
  for (const provider of serviceProviders) {
    const userId = emailToUserId[provider.userEmail];
    if (!userId) {
      console.log(`⚠️  Skipping provider ${provider.title} - user ${provider.userEmail} not found`);
      continue;
    }

    // Use RPC to bypass RLS
    const { error } = await supabaseAdmin.rpc('insert_service_provider', {
      p_id: provider.id,
      p_user_id: userId,
      p_service_type_id: provider.serviceTypeId,
      p_title: provider.title,
      p_description: provider.description,
      p_hourly_rate: provider.hourlyRate,
      p_rating: provider.rating,
      p_review_count: provider.reviewCount,
      p_location: provider.location,
      p_images: provider.images,
      p_is_verified: true,
      p_is_active: true,
    });

    if (!error) {
      console.log(`✅ Created service provider: ${provider.title}`);
      providersCreated++;
    } else {
      console.error(`❌ Failed to create service provider ${provider.title}: ${error.message}`);
    }
  }

  // Insert bookings
  const bookings = [
    {
      userEmail: 'emma.davis@email.com',
      providerId: '880e8400-e29b-41d4-a716-446655440001',
      status: 'confirmed',
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      startTime: '10:00:00',
      endTime: '13:00:00',
      duration: 3,
      totalPrice: 75.00,
    },
    {
      userEmail: 'lisa.wang@email.com',
      providerId: '880e8400-e29b-41d4-a716-446655440002',
      status: 'pending',
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      startTime: '14:00:00',
      endTime: '16:00:00',
      duration: 2,
      totalPrice: 120.00,
    },
  ];

  let bookingsCreated = 0;
  for (const booking of bookings) {
    const userId = emailToUserId[booking.userEmail];
    if (!userId) {
      console.log(`⚠️  Skipping booking - user ${booking.userEmail} not found`);
      continue;
    }

    // Use RPC to bypass RLS
    const { error } = await supabaseAdmin.rpc('insert_booking', {
      p_user_id: userId,
      p_service_provider_id: booking.providerId,
      p_date: booking.date.toISOString().split('T')[0], // Format as YYYY-MM-DD
      p_start_time: booking.startTime,
      p_end_time: booking.endTime,
      p_duration: booking.duration,
      p_total_price: booking.totalPrice,
      p_status: booking.status,
    });

    if (!error) {
      console.log(`✅ Created booking for ${booking.userEmail}`);
      bookingsCreated++;
    } else {
      console.error(`❌ Failed to create booking: ${error.message}`);
    }
  }

  console.log(`\n   ✅ Service providers: ${providersCreated}`);
  console.log(`   ✅ Bookings: ${bookingsCreated}`);
}

async function setupDatabase() {
  console.log('🚀 Starting automated database setup...\n');
  console.log('Workflow:');
  console.log('  1. 📦 Reset database & run migrations (creates tables, no users)');
  console.log('  2. 🔐 Sign up users in Authentication (proper password hashing)');
  console.log('  3. 👤 Create profiles in public.users (just user info, not for login)');
  console.log('  4. 📊 Populate other tables (service_providers, bookings, etc.)\n');
  console.log('   ✅ UUIDs match automatically between auth.users and public.users!\n');

  try {
    // Step 1: Ensure Supabase is running
    console.log('🔍 Checking if Supabase is running...\n');
    try {
      execSync('npx supabase status --output json', {
        stdio: 'pipe',
        cwd: path.join(__dirname, '..'),
      });
      console.log('✅ Supabase is running\n');
    } catch (error) {
      console.log('⚠️  Supabase might not be running. Starting it...\n');
      try {
        execSync('npx supabase start', {
          stdio: 'inherit',
          cwd: path.join(__dirname, '..'),
        });
        // Wait a bit for services to be ready
        await new Promise(resolve => setTimeout(resolve, 3000));
      } catch (startError) {
        console.error('❌ Failed to start Supabase:', startError.message);
        console.error('   Please run: npm run supabase:start');
        process.exit(1);
      }
    }

    // Step 2: Reset database and run migrations
    console.log('🗑️  Step 1: Resetting database and running migrations...\n');
    console.log('   This creates tables but does NOT insert users.\n');
    
    try {
      execSync('npx supabase db reset --local', {
        stdio: 'inherit',
        cwd: path.join(__dirname, '..'),
      });
      console.log('\n✅ Database reset complete (migrations applied)\n');
    } catch (error) {
      console.error('❌ Failed to reset database:', error.message);
      process.exit(1);
    }

    // Step 3: Sign up users and create profiles
    console.log('🔐 Step 2: Signing up users in Authentication...\n');
    const createdUsers = await createSeedUsers();

    if (createdUsers.length === 0) {
      console.log('\n⚠️  No users were created. Check errors above.');
      process.exit(1);
    }

    // Step 4: Populate service providers and bookings
    await populateServiceProvidersAndBookings(createdUsers);

    console.log('\n✅ Setup complete!\n');
    console.log('📋 Summary:');
    console.log(`   ✅ Users signed up in Authentication: ${createdUsers.length}`);
    console.log(`   ✅ Profiles created in public.users: ${createdUsers.length}`);
    console.log(`   ✅ Service providers and bookings populated`);
    console.log('\n🔑 Default password for all users: Password123!');
    console.log('\n✨ Database setup completed successfully!');
    console.log('   Users can now log in with their email and password ✅');
  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase };

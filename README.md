# BookMe.Ph - Service Booking Platform

A modern, full-stack service booking platform built with Next.js 14, TypeScript, Tailwind CSS, and Supabase. Connect customers with trusted service providers for babysitting, beauty services, home cleaning, pet care, tutoring, and more.

## 🚀 Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Type Safety**: Comprehensive TypeScript interfaces and Zod validation schemas
- **Responsive Design**: Mobile-first approach with beautiful, accessible UI
- **Performance Optimized**: React Server Components, memoization, and lazy loading
- **Reusable Components**: Modular, maintainable component architecture
- **Mock Data**: Complete mock data setup for development and testing
- **Supabase Ready**: Configured for real-time database operations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Validation**: Zod
- **Icons**: Lucide React
- **UI Components**: Custom components with Tailwind CSS

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd bookme_ph
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp env.example .env.local
   ```

   Update `.env.local` with your Supabase credentials:

   **For Production/Remote Supabase:**

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXT_PUBLIC_SUPABASE_EMULATOR=false
   ```

   **For Local Supabase Emulator:**

   ```env
   NEXT_PUBLIC_SUPABASE_EMULATOR=true
   NEXT_PUBLIC_SUPABASE_EMULATOR_URL=http://localhost:54321
   NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
   ```

4. **Run the development server**

   **Using Remote Supabase:**

   ```bash
   npm run dev
   ```

   **Using Local Supabase Emulator:**

   ```bash
   npm run dev:emulator
   ```

   **Note:** Docker Desktop must be installed and running for the emulator to work. See the [Using Supabase Emulator](#using-supabase-emulator) section for details.

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                          # Next.js App Router (SSR)
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page (SSR)
│
├── components/
│   ├── layout/                  # Layout components (organized)
│   │   ├── header/             # Header with sub-components
│   │   └── footer/             # Footer with sub-components
│   │
│   ├── pages/                  # Page-specific components
│   │   └── landing/           # Landing page sections
│   │       ├── hero-section/
│   │       ├── service-categories-section/
│   │       ├── featured-providers-section/
│   │       ├── how-it-works-section/
│   │       ├── features-section/
│   │       ├── stats-section/
│   │       └── cta-section/
│   │
│   ├── common/                 # Shared components
│   │   └── section-header/
│   │
│   ├── ui/                     # Base UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── container.tsx
│   │   ├── section.tsx
│   │   └── loading.tsx
│   │
│   └── [feature-components]   # Feature-specific components
│
├── hooks/                      # Custom React hooks
│   └── use-service-data.ts
│
└── lib/                        # Utilities and configurations
    ├── types.ts                # TypeScript interfaces
    ├── schemas.ts              # Zod validation schemas
    ├── supabase.ts             # Supabase client
    ├── mock-data.ts            # Mock data for development
    └── utils.ts                # Utility functions
```

## 🎨 Design System

The application uses a consistent design system with:

- **Color Palette**: Blue primary (#3B82F6), with semantic colors for success, warning, and error states
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent spacing scale using Tailwind's spacing system
- **Components**: Reusable, accessible components with proper ARIA labels
- **Responsive**: Mobile-first design with breakpoints for tablet and desktop

## 🔧 Key Components

### ServiceProviderCard

Displays service provider information with:

- Profile image and verification badge
- Rating and review count
- Service description and pricing
- Location and availability
- Book now action button

### ServiceCategoryCard

Shows service categories with:

- Category icon and color
- Category name and description
- Hover effects and click handling

### SearchBar

Advanced search functionality with:

- Service type search
- Location filtering
- Date/time selection
- Form validation

## 🏛️ Architecture

### SSR vs CSR Separation

The application follows a clear separation between Server-Side Rendering (SSR) and Client-Side Rendering (CSR):

**Server Components (SSR)** - Used for:

- Static content and SEO-important elements
- Initial data fetching
- Layout components without state
- Non-interactive presentational components

**Client Components (CSR)** - Used for:

- Interactive elements (onClick handlers)
- State management (useState, useEffect)
- User input and forms
- Browser APIs usage

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed documentation.

## 📊 Performance Optimizations

- **Server Components First**: Maximize SSR for better performance
- **Minimal Client JavaScript**: Only interactive components use 'use client'
- **React.memo**: Prevents unnecessary re-renders
- **useMemo**: Memoizes expensive calculations
- **useCallback**: Memoizes event handlers
- **Lazy Loading**: Suspense boundaries for loading states
- **Image Optimization**: Next.js Image component with proper sizing
- **Code Splitting**: Automatic with organized folder structure

## 🧪 Development

### Using Supabase Emulator

The project supports both remote Supabase and local Supabase emulator for development.

**Prerequisites:**

- **Docker Desktop** - Required for running the Supabase emulator locally
  - Download and install from: https://docs.docker.com/desktop
  - Make sure Docker Desktop is running before starting the emulator
- The Supabase CLI is run via `npx`, so no global installation is required

**To use the emulator:**

1. **Install and start Docker Desktop** (if not already installed)
   - Download from: https://docs.docker.com/desktop
   - Make sure Docker Desktop is running (you should see the Docker icon in your system tray)

2. Initialize Supabase in your project (first time only):

   ```bash
   npm run supabase:init
   ```

   This creates a `supabase` folder with configuration files.

3. Set `NEXT_PUBLIC_SUPABASE_EMULATOR=true` in your `.env.local`

4. Start the emulator and dev server:

   ```bash
   npm run dev:emulator
   ```

   Or start them separately:

   ```bash
   npm run supabase:start
   npm run dev
   ```

5. **Access the Supabase Studio (Dashboard) in your browser:**
   - Open your browser and navigate to: **`http://localhost:54323`**
   - This is the Supabase Studio interface where you can:
     - View and manage your database tables
     - Run SQL queries
     - Test authentication
     - View API documentation
     - Manage storage buckets

   **Alternative ways to get the Studio URL:**
   - Check the terminal output when you run `npm run supabase:start` - it will display all service URLs
   - Run `npm run supabase:status` to see all running services and their URLs

6. Stop the emulator when done:
   ```bash
   npm run supabase:stop
   ```

**Important: Data Persistence**

⚠️ **By default, data in the Supabase emulator is NOT persisted between sessions or PC restarts.** When you stop the emulator or restart your PC, all data is lost.

**To persist and restore data after PC restart:**

1. **Use Database Migrations (Recommended for Schema & Seed Data):**

   **How it works:**
   - Migrations are SQL files in `supabase/migrations/` folder
   - They run automatically in order when you start the emulator
   - Schema and seed data are recreated every time - consistent and reliable!

   **After PC restart or first time setup:**

   ```bash
   # Option 1: Automated setup (RECOMMENDED - correct order, UUIDs match)
   # Order: 1. Create auth users FIRST (like signup)
   #        2. Reset DB & run migrations (populates users table with matching UUIDs)
   #        3. Populate other tables (service_providers, bookings, etc.)
   npm run supabase:setup

   # Option 2: Manual step-by-step (same order)
   npm run supabase:start
   npm run supabase:seed:auth  # Step 1: Create auth users FIRST
   npm run supabase:db:reset   # Step 2: Run migrations (UUIDs match!)

   # Option 3: Simple reset (UUIDs won't match - not recommended)
   npm run supabase:start:fresh
   ```

   **Why this order works:**
   - Migrations run first → insert into `public.users` with predefined UUIDs
   - Auth users created after → use the SAME UUIDs (like signing them up)
   - UUIDs match perfectly between `auth.users` and `public.users` ✅

   **Note:** Migrations don't run automatically on `supabase start` if the database already exists. Use `db reset` to apply migrations.

   **Creating new migrations:**

   ```bash
   # Create a new migration file
   npm run supabase:migration:new add_reviews_table

   # Edit the generated file in supabase/migrations/
   # Then restart the emulator to apply it
   ```

   **Reset database (re-run all migrations):**

   ```bash
   npm run supabase:db:reset
   ```

   This drops all tables and re-runs all migrations from scratch.

   **Current migrations:**
   - `20240101000000_initial_schema.sql` - Creates all tables, indexes, and triggers
   - `20240101000001_seed_data.sql` - Inserts initial test data (categories, types, users, providers, bookings)
     - **Note:** Users in this migration use specific UUIDs. Run `supabase:seed:auth` FIRST to create auth users with matching UUIDs
   - `20240101000002_sync_auth_users.sql` - Helper functions for auth user management
   - `20240101000003_enable_rls.sql` - Enables Row Level Security and creates policies

2. **Automated Database Setup (Recommended):**

   **✨ Use the automated setup script for the correct order:**

   ```bash
   npm run supabase:setup
   ```

   **What this does:**
   1. ✅ **Resets database & runs migrations** → creates tables (no users inserted)
   2. ✅ **Signs up users in Authentication** → creates users in `auth.users` with proper password hashing
   3. ✅ **Creates profiles in public.users** → inserts user info using auth UUIDs
   4. ✅ **Populates other tables** → service_providers, bookings, etc. using actual user UUIDs
   5. ✅ **Result:** UUIDs match automatically between `auth.users` and `public.users`!

   **Result:** UUIDs match perfectly between `auth.users` and `public.users`! 🎯

   **This workflow ensures:**
   - Users are signed up in Authentication first (proper password hashing) ✅
   - Profiles are created in `public.users` using auth UUIDs ✅
   - UUIDs match automatically between `auth.users` and `public.users` ✅
   - All other tables reference the correct user IDs
   - Works correctly after PC restart (just run `npm run supabase:setup`)

   **Workflow after PC restart:**

   ```bash
   # Just run the setup script - it handles everything in the correct order
   npm run supabase:setup
   ```

   This will:
   1. Check if Supabase is running (starts it if needed)
   2. Reset database and run migrations (creates tables, no users)
   3. Sign up users in Authentication (proper password hashing)
   4. Create profiles in `public.users` using auth UUIDs
   5. Populate service_providers and bookings
   6. Populate other tables

   **How it works:**
   1. Users are signed up in Authentication (proper password hashing) ✅
   2. Profiles are created in `public.users` using the auth UUIDs ✅
   3. UUIDs match automatically between `auth.users` and `public.users` ✅
   4. Service providers and bookings are populated using the actual user UUIDs ✅

   **Default passwords for seed users:**
   - All seed users: `Password123!`
   - Seed user emails (for testing):
     - `sarah.johnson@email.com`
     - `mike.chen@email.com`
     - `emma.davis@email.com`
     - `alex.rodriguez@email.com`
     - `lisa.wang@email.com`

   **Note:** UUIDs are generated by Authentication (not predefined), so they will be different each time you run `supabase:setup`. This is expected and correct - the important thing is that UUIDs match between `auth.users` and `public.users`.

   **Note:** New users created through the signup form are automatically created in both `auth.users` and `public.users` with matching UUIDs using the same approach.

3. **Export/Import Database (For Manually Added Test Data):**

   **When to use:** If you've added test data manually (through your app or Supabase Studio) and want to preserve it after restart.

   **What's included in database backup:**
   - ✅ All database tables and data
   - ✅ **Authentication data** (users, sessions, tokens) - stored in `auth.users` and `auth.sessions`
   - ✅ All your manually added records
   - ❌ **Storage files** (images, documents) - NOT included, see below
   - ❌ **Edge Functions code** - stored in your repo, not in database
   - ❌ **Realtime subscriptions** - no data to backup (it's a feature)

   **Before shutting down/restarting PC:**

   ```bash
   # Database only (includes auth data)
   npm run supabase:backup

   # Database + Storage (if you have uploaded files)
   npm run supabase:backup:full
   ```

   This creates a complete SQL dump of your database (including all your manually added data + auth) in `supabase/backups/dump.sql`

   **After PC restart:**

   ```bash
   # Option 1: Restore from backup (includes migrations + your data + auth)
   npm run supabase:restore

   # Option 2: Restore database + storage
   npm run supabase:restore:full

   # Option 3: Start fresh with migrations only (loses manually added data)
   npm run supabase:start:fresh
   ```

   **How it works:**
   - `supabase:restore` resets the database, runs migrations, then restores your backup
   - If no backup exists, it just runs migrations (fresh start)
   - Your manually added data AND authentication users are preserved in the backup file

   **Manual restore via Supabase Studio (alternative):**
   1. Start emulator: `npm run supabase:start:fresh`
   2. Open `http://localhost:54323`
   3. Go to **SQL Editor**
   4. Open `supabase/backups/dump.sql` and copy its contents
   5. Paste into SQL Editor and click **Run**

4. **Storage Files (Images, Documents, etc.):**

   **✅ Storage backup is now supported!** Use `npm run supabase:backup:full` to backup both database and storage.

   **Backup Storage Files:**

   ```bash
   # Backup storage only
   npm run supabase:storage:backup

   # Backup database + storage together
   npm run supabase:backup:full
   ```

   **Restore Storage Files:**

   ```bash
   # Restore storage only
   npm run supabase:storage:restore

   # Restore database + storage together
   npm run supabase:restore:full
   ```

   **How it works:**
   - Storage backup downloads all files from all buckets to `supabase/backups/storage/`
   - Files are organized by bucket name
   - Storage restore uploads all files back to their respective buckets
   - Works with nested folders and maintains directory structure

   **Storage Backup Location:**
   - Files are saved to: `supabase/backups/storage/<bucket-name>/<file-path>`
   - Example: `supabase/backups/storage/images/user-123/photo.jpg`

   **Note:** Make sure Supabase emulator is running before backing up or restoring storage.

5. **Edge Functions:**
   - ✅ Code is in your repository (`supabase/functions/`)
   - ✅ No backup needed - it's version controlled
   - ✅ Deploy with: `npx supabase functions deploy <function-name>`

6. **Realtime:**
   - ✅ No data to backup - it's a real-time feature
   - ✅ Works automatically when emulator is running
   - ✅ No persistence needed (it's event-based)

7. **Configure Docker Volumes (Advanced - Full Persistence):**
   - Modify `supabase/docker-compose.yml` to add volume mapping for storage
   - This requires manual configuration and may conflict with Supabase CLI updates
   - Not recommended unless you need true persistence without migrations

**Note:**

- Docker Desktop must be running before starting the Supabase emulator
- The Supabase CLI is run via `npx`, so no global installation is required
- The emulator uses default credentials that are automatically configured
- You don't need to set `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` when using the emulator
- If you encounter Docker connection errors, make sure Docker Desktop is running and try running your terminal as Administrator (Windows)

### Understanding Migrations vs Backups

**Migrations** (for schema & seed data):

- ✅ Version-controlled SQL files in `supabase/migrations/`
- ✅ Always recreate the same schema and seed data
- ✅ Perfect for: table structures, initial test data, schema changes
- ✅ Use: `npm run supabase:start:fresh` or `npm run supabase:db:reset`

**Backups** (for manually added data):

- 💾 SQL dump files in `supabase/backups/`
- 💾 Preserves data you added through your app or Supabase Studio
- 💾 Perfect for: test data you created, user accounts you registered, bookings you made
- 💾 Use: `npm run supabase:backup` before shutdown, `npm run supabase:restore` after restart

### What Gets Backed Up? 📦

| Service             | Included in Backup?       | Notes                                                             |
| ------------------- | ------------------------- | ----------------------------------------------------------------- |
| **Database Tables** | ✅ Yes                    | All your data, including manually added records                   |
| **Authentication**  | ✅ Yes                    | Users, sessions, tokens (stored in `auth.users`, `auth.sessions`) |
| **Storage Files**   | ✅ Yes (with full backup) | Images, documents - backed up to `supabase/backups/storage/`      |
| **Edge Functions**  | ✅ Code in repo           | Functions code is in `supabase/functions/` (version controlled)   |
| **Realtime**        | N/A                       | No data to backup - it's a real-time feature                      |
| **Database Schema** | ✅ Via Migrations         | Schema is in `supabase/migrations/` (version controlled)          |

**Summary:**

- ✅ Database backup includes: All tables + Authentication data
- ✅ Storage backup includes: All files from all buckets (use `npm run supabase:backup:full`)
- ✅ Edge Functions: Code is in your repo, no backup needed
- ✅ Realtime: No persistence needed (event-based feature)

**Recommended Workflow:**

1. **Development:** Use migrations for schema + seed data
2. **Testing:** Add test data through your app
3. **Before shutdown:** Run `npm run supabase:backup` to save your test data
4. **After restart:** Run `npm run supabase:restore` to get everything back

### Database Migrations

The project uses Supabase migrations to manage database schema and seed data. Migrations ensure your database is always in a consistent state, even after PC restarts.

**Key Benefits:**

- ✅ Schema and seed data automatically recreated on every emulator start
- ✅ No manual restore needed after PC restart
- ✅ Version-controlled database changes
- ✅ Consistent development environment for all team members
- ✅ Easy to add new tables or modify existing ones

**Migration Files:**

- `supabase/migrations/20240101000000_initial_schema.sql` - Creates all database tables, indexes, and triggers
- `supabase/migrations/20240101000001_seed_data.sql` - Inserts initial test data (categories, service types, users, providers, bookings)

**Workflow:**

1. **First time or after PC restart:** `npm run supabase:start:fresh` (resets DB and applies all migrations)
2. **Regular development:** `npm run supabase:start` (starts emulator)
3. **After creating new migration:** `npm run supabase:db:reset` (applies new migrations)
4. Make changes: Edit your code, test with seed data

**After PC Restart:**

- **With manually added data:** `npm run supabase:restore` (restores migrations + your backup)
- **Fresh start (migrations only):** `npm run supabase:start:fresh` (just migrations, no backup)

## 📋 Quick Reference: Storing & Restoring Data

### Scenario 1: You only use migrations (no manual data)

```bash
# After PC restart
npm run supabase:start:fresh
```

✅ Gets you: Schema + seed data from migrations

### Scenario 2: You added test data manually and want to keep it

```bash
# Before shutting down
npm run supabase:backup

# After PC restart
npm run supabase:restore
```

✅ Gets you: Schema + seed data + your manually added data + authentication users

### Scenario 2b: You added test data AND uploaded files to storage

```bash
# Before shutting down (database + storage)
npm run supabase:backup:full

# After PC restart
npm run supabase:restore:full
```

✅ Gets you: Schema + seed data + your manually added data + authentication users + all storage files

### Scenario 3: You want to start completely fresh

```bash
# Delete backup if exists, then
npm run supabase:start:fresh
```

✅ Gets you: Clean database with only migrations

### Available Scripts

- `npm run dev` - Start development server (uses remote Supabase)
- `npm run dev:emulator` - Start development server with Supabase emulator
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run supabase:init` - Initialize Supabase in your project (first time only)
- `npm run supabase:start` - Start Supabase emulator
- `npm run supabase:setup` - **Automated setup**: Create auth users FIRST → Reset DB & migrations → Populate tables (ensures UUIDs match)
- `npm run supabase:reset:full` - Alias for `supabase:setup` (same as above)
- `npm run supabase:start:fresh` - Reset database and start emulator (applies all migrations)
- `npm run supabase:start:fresh:with-seed` - Stop → Setup (with auth users) → Start emulator
- `npm run supabase:stop` - Stop Supabase emulator
- `npm run supabase:status` - Check Supabase emulator status
- `npm run supabase:db:reset` - Reset database and re-run all migrations
- `npm run supabase:backup` - Backup database (includes manually added data + auth) to `supabase/backups/dump.sql`
- `npm run supabase:backup:full` - Backup database + storage (complete backup)
- `npm run supabase:restore` - Restore database from backup (migrations + your data + auth)
- `npm run supabase:restore:full` - Restore database + storage (complete restore)
- `npm run supabase:storage:backup` - Backup storage files only (all buckets)
- `npm run supabase:storage:restore` - Restore storage files only (all buckets)
- `npm run supabase:seed:auth` - Create auth users for seed data FIRST (ensures UUIDs match)
- `npm run supabase:seed:full` - Create auth users, then reset database with migrations (all-in-one)
- `npm run supabase:auth:sync` - Sync existing users from `public.users` to Supabase Auth (creates new UUIDs)
- `npm run supabase:db:dump` - Export database to SQL file (low-level command)
- `npm run supabase:db:restore` - Restore database from backup (low-level command)
- `npm run supabase:migration:new <name>` - Create a new migration file
- `npm run supabase:migration:up` - Apply pending migrations

### Mock Data

The application includes comprehensive mock data for:

- Service categories (6 categories)
- Service providers (5 providers)
- Users and reviews
- Bookings and availability

## 🚀 Deployment

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Deploy to Vercel** (recommended)

   ```bash
   npx vercel
   ```

3. **Set environment variables** in your deployment platform
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 🔮 Future Enhancements

- [ ] User authentication and profiles
- [ ] Real-time booking system
- [ ] Payment integration
- [ ] Review and rating system
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Advanced search filters
- [ ] Provider dashboard
- [ ] Admin panel

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support, email support@bookme.ph or create an issue in the repository.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS

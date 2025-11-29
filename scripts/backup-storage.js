#!/usr/bin/env node

/**
 * Backup Supabase Storage files from emulator
 * Downloads all files from all storage buckets to supabase/backups/storage/
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_URL || 'http://localhost:54321';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';

const BACKUP_DIR = path.join(process.cwd(), 'supabase', 'backups', 'storage');

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function backupBucket(supabase, bucketName) {
  console.log(`📦 Backing up bucket: ${bucketName}`);
  
  const bucketDir = path.join(BACKUP_DIR, bucketName);
  await ensureDir(bucketDir);

  // List all files in the bucket
  const { data: files, error: listError } = await supabase.storage
    .from(bucketName)
    .list('', {
      limit: 1000,
      offset: 0,
      sortBy: { column: 'name', order: 'asc' }
    });

  if (listError) {
    console.error(`❌ Error listing files in ${bucketName}:`, listError.message);
    return { bucket: bucketName, files: 0, error: listError.message };
  }

  if (!files || files.length === 0) {
    console.log(`   ℹ️  Bucket ${bucketName} is empty`);
    return { bucket: bucketName, files: 0 };
  }

  let backedUp = 0;
  let errors = 0;

  // Download each file
  for (const file of files) {
    if (file.id === null) {
      // This is a folder, skip for now (can be extended to handle folders)
      continue;
    }

    try {
      const filePath = file.name;
      const { data: fileData, error: downloadError } = await supabase.storage
        .from(bucketName)
        .download(filePath);

      if (downloadError) {
        console.error(`   ❌ Error downloading ${filePath}:`, downloadError.message);
        errors++;
        continue;
      }

      // Create subdirectories if needed
      const fullPath = path.join(bucketDir, filePath);
      const fileDir = path.dirname(fullPath);
      await ensureDir(fileDir);

      // Convert blob to buffer and save
      const arrayBuffer = await fileData.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(fullPath, buffer);

      backedUp++;
      console.log(`   ✅ ${filePath} (${(buffer.length / 1024).toFixed(2)} KB)`);
    } catch (error) {
      console.error(`   ❌ Error processing ${file.name}:`, error.message);
      errors++;
    }
  }

  return { bucket: bucketName, files: backedUp, errors };
}

async function backupAllStorage() {
  console.log('🚀 Starting Supabase Storage backup...\n');
  console.log(`📡 Connecting to: ${SUPABASE_URL}\n`);

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  // Ensure backup directory exists
  await ensureDir(BACKUP_DIR);

  // List all buckets
  const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();

  if (bucketsError) {
    console.error('❌ Error listing buckets:', bucketsError.message);
    console.error('\n💡 Make sure Supabase emulator is running: npm run supabase:start');
    process.exit(1);
  }

  if (!buckets || buckets.length === 0) {
    console.log('ℹ️  No storage buckets found');
    return;
  }

  console.log(`📋 Found ${buckets.length} bucket(s):\n`);

  const results = [];
  for (const bucket of buckets) {
    const result = await backupBucket(supabase, bucket.name);
    results.push(result);
    console.log(''); // Empty line for readability
  }

  // Summary
  console.log('📊 Backup Summary:');
  console.log('─────────────────');
  const totalFiles = results.reduce((sum, r) => sum + r.files, 0);
  const totalErrors = results.reduce((sum, r) => sum + (r.errors || 0), 0);
  
  results.forEach(r => {
    if (r.files > 0) {
      console.log(`   ${r.bucket}: ${r.files} file(s)`);
    }
  });

  console.log(`\n✅ Total: ${totalFiles} file(s) backed up`);
  if (totalErrors > 0) {
    console.log(`⚠️  ${totalErrors} error(s) occurred`);
  }
  console.log(`\n💾 Backup location: ${BACKUP_DIR}`);
}

// Run backup
backupAllStorage().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});


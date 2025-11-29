#!/usr/bin/env node

/**
 * Restore Supabase Storage files to emulator
 * Uploads all files from supabase/backups/storage/ back to storage buckets
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_URL || 'http://localhost:54321';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_EMULATOR_ANON_KEY || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';

const BACKUP_DIR = path.join(process.cwd(), 'supabase', 'backups', 'storage');

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      getAllFiles(filePath, fileList);
    } else {
      fileList.push(filePath);
    }
  });

  return fileList;
}

async function restoreBucket(supabase, bucketName) {
  console.log(`📦 Restoring bucket: ${bucketName}`);

  const bucketDir = path.join(BACKUP_DIR, bucketName);

  if (!fs.existsSync(bucketDir)) {
    console.log(`   ℹ️  No backup found for ${bucketName}`);
    return { bucket: bucketName, files: 0 };
  }

  // Get all files in the backup directory
  const files = getAllFiles(bucketDir);
  
  if (files.length === 0) {
    console.log(`   ℹ️  Bucket ${bucketName} backup is empty`);
    return { bucket: bucketName, files: 0 };
  }

  let restored = 0;
  let errors = 0;

  for (const filePath of files) {
    try {
      // Get relative path from bucket directory
      const relativePath = path.relative(bucketDir, filePath).replace(/\\/g, '/');
      
      // Read file
      const fileBuffer = fs.readFileSync(filePath);

      // Upload file (Supabase client accepts Buffer in Node.js)
      const { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(relativePath, fileBuffer, {
          upsert: true, // Overwrite if exists
          contentType: 'application/octet-stream'
        });

      if (uploadError) {
        console.error(`   ❌ Error uploading ${relativePath}:`, uploadError.message);
        errors++;
        continue;
      }

      restored++;
      const sizeKB = (fileBuffer.length / 1024).toFixed(2);
      console.log(`   ✅ ${relativePath} (${sizeKB} KB)`);
    } catch (error) {
      console.error(`   ❌ Error processing ${filePath}:`, error.message);
      errors++;
    }
  }

  return { bucket: bucketName, files: restored, errors };
}

async function restoreAllStorage() {
  console.log('🚀 Starting Supabase Storage restore...\n');
  console.log(`📡 Connecting to: ${SUPABASE_URL}\n`);

  if (!fs.existsSync(BACKUP_DIR)) {
    console.log('ℹ️  No storage backup found');
    console.log(`💡 Backup directory: ${BACKUP_DIR}`);
    console.log('💡 Run "npm run supabase:storage:backup" first to create a backup');
    return;
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  // Get all bucket directories
  const buckets = fs.readdirSync(BACKUP_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  if (buckets.length === 0) {
    console.log('ℹ️  No bucket backups found');
    return;
  }

  console.log(`📋 Found ${buckets.length} bucket backup(s):\n`);

  const results = [];
  for (const bucketName of buckets) {
    const result = await restoreBucket(supabase, bucketName);
    results.push(result);
    console.log(''); // Empty line for readability
  }

  // Summary
  console.log('📊 Restore Summary:');
  console.log('──────────────────');
  const totalFiles = results.reduce((sum, r) => sum + r.files, 0);
  const totalErrors = results.reduce((sum, r) => sum + (r.errors || 0), 0);
  
  results.forEach(r => {
    if (r.files > 0) {
      console.log(`   ${r.bucket}: ${r.files} file(s)`);
    }
  });

  console.log(`\n✅ Total: ${totalFiles} file(s) restored`);
  if (totalErrors > 0) {
    console.log(`⚠️  ${totalErrors} error(s) occurred`);
  }
}

// Run restore
restoreAllStorage().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});


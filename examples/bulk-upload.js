/**
 * Bulk Upload Example: Upload multiple files and folders
 */

import ZestyManager from '../src/index.js';
import fs from 'fs';
import path from 'path';
import { glob } from 'glob';

async function main() {
  try {
    const manager = new ZestyManager();
    await manager.initialize();

    // Replace with your instance ZUID
    const instanceZUID = process.argv[2];

    if (!instanceZUID) {
      console.error('Usage: node bulk-upload.js <instance-zuid>');
      console.error('Example: node bulk-upload.js 8-abc123def');
      process.exit(1);
    }

    console.log(`Uploading files to instance: ${instanceZUID}\n`);

    // Define file patterns to upload
    const filePatterns = [
      './examples/images/**/*.{jpg,jpeg,png,gif}',
      './examples/assets/**/*.{html,css,js}',
      './examples/documents/**/*.pdf'
    ];

    // Collect all files
    const allFiles = [];
    for (const pattern of filePatterns) {
      const matches = await glob(pattern);
      allFiles.push(...matches);
    }

    if (allFiles.length === 0) {
      console.log('No files found to upload.');
      console.log('Create some files in the examples/ directory or update the patterns.');
      return;
    }

    console.log(`Found ${allFiles.length} files to upload:\n`);
    allFiles.forEach(file => console.log(`  - ${file}`));

    // Upload all files
    console.log('\nUploading...');
    const results = await manager.uploadFiles(instanceZUID, allFiles);

    // Display results
    console.log('\n=== Upload Results ===\n');

    const successful = results.filter(r => r.success);
    const failed = results.filter(r => !r.success);

    successful.forEach(result => {
      console.log(`✓ ${path.basename(result.file)}`);
      if (result.data?.url) {
        console.log(`  URL: ${result.data.url}`);
      }
    });

    if (failed.length > 0) {
      console.log('\nFailed uploads:');
      failed.forEach(result => {
        console.log(`✗ ${path.basename(result.file)}: ${result.error}`);
      });
    }

    console.log(`\n=== Summary ===`);
    console.log(`✓ Successful: ${successful.length}`);
    console.log(`✗ Failed: ${failed.length}`);
    console.log(`Total: ${results.length}`);

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();

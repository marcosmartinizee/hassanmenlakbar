#!/usr/bin/env node

/**
 * CLI tool to upload files to Zesty.io instances
 */

import { Command } from 'commander';
import ZestyManager from '../index.js';
import fs from 'fs';
import path from 'path';
import { glob } from 'glob';

const program = new Command();

program
  .name('upload-files')
  .description('Upload files (photos, HTML, etc.) to a Zesty.io instance')
  .version('1.0.0');

program
  .argument('<instance-zuid>', 'Instance ZUID')
  .argument('<files...>', 'File paths or glob patterns')
  .option('-t, --title <title>', 'Title for uploaded files')
  .option('-b, --bin <binId>', 'Media bin ID')
  .option('-g, --group <groupId>', 'Media group ID')
  .action(async (instanceZUID, filePatterns, options) => {
    try {
      console.log(`Uploading files to instance: ${instanceZUID}`);

      // Resolve file paths from patterns
      const filePaths = [];
      for (const pattern of filePatterns) {
        if (fs.existsSync(pattern) && fs.statSync(pattern).isFile()) {
          filePaths.push(pattern);
        } else {
          const matches = await glob(pattern);
          filePaths.push(...matches);
        }
      }

      if (filePaths.length === 0) {
        console.error('✗ No files found matching the patterns');
        process.exit(1);
      }

      console.log(`\nFound ${filePaths.length} file(s) to upload:`);
      filePaths.forEach(file => console.log(`  - ${file}`));

      const manager = new ZestyManager();
      await manager.initialize();

      const uploadOptions = {};
      if (options.title) uploadOptions.title = options.title;
      if (options.bin) uploadOptions.binId = options.bin;
      if (options.group) uploadOptions.groupId = options.group;

      console.log('\nUploading files...');
      const results = await manager.uploadFiles(instanceZUID, filePaths, uploadOptions);

      console.log('\n=== Upload Results ===\n');
      let successCount = 0;
      let failCount = 0;

      results.forEach(result => {
        if (result.success) {
          successCount++;
          console.log(`✓ ${path.basename(result.file)}`);
          if (result.data && result.data.url) {
            console.log(`  URL: ${result.data.url}`);
          }
        } else {
          failCount++;
          console.log(`✗ ${path.basename(result.file)}`);
          console.log(`  Error: ${result.error}`);
        }
      });

      console.log(`\nSummary: ${successCount} succeeded, ${failCount} failed`);

      process.exit(failCount > 0 ? 1 : 0);
    } catch (error) {
      console.error('\n✗ Error:', error.message);
      process.exit(1);
    }
  });

program.parse();

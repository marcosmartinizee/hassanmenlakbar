#!/usr/bin/env node

/**
 * CLI tool to create Zesty.io instances
 */

import { Command } from 'commander';
import ZestyManager from '../index.js';

const program = new Command();

program
  .name('create-instance')
  .description('Create a new Zesty.io instance')
  .version('1.0.0');

program
  .argument('<name>', 'Instance name')
  .option('-b, --blueprint <zuid>', 'Blueprint ZUID to use')
  .option('-e, --ecosystem <zuid>', 'Ecosystem ZUID')
  .action(async (name, options) => {
    try {
      console.log(`Creating instance: ${name}`);

      const manager = new ZestyManager();
      await manager.initialize();

      const instanceOptions = {};
      if (options.blueprint) {
        instanceOptions.blueprintZUID = options.blueprint;
      }
      if (options.ecosystem) {
        instanceOptions.ecoZUID = options.ecosystem;
      }

      const result = await manager.createInstance(name, instanceOptions);

      console.log('\n✓ Instance created successfully!');
      console.log('\nInstance Details:');
      console.log('ZUID:', result.data.ZUID);
      console.log('Name:', result.data.name);
      console.log('URL:', `https://${result.data.ZUID}.manager.zesty.io`);

      process.exit(0);
    } catch (error) {
      console.error('\n✗ Error:', error.message);
      process.exit(1);
    }
  });

program.parse();

#!/usr/bin/env node

/**
 * CLI tool to manage domains and subdomains for Zesty.io instances
 */

import { Command } from 'commander';
import ZestyManager from '../index.js';

const program = new Command();

program
  .name('manage-domains')
  .description('Manage domains and subdomains for Zesty.io instances')
  .version('1.0.0');

// List domains
program
  .command('list')
  .description('List all domains for an instance')
  .argument('<instance-zuid>', 'Instance ZUID')
  .action(async (instanceZUID) => {
    try {
      const manager = new ZestyManager();
      await manager.initialize();

      const domains = await manager.domains.getDomains(instanceZUID);

      console.log(`\n=== Domains for ${instanceZUID} ===\n`);
      if (domains.length === 0) {
        console.log('No domains configured');
      } else {
        domains.forEach(domain => {
          console.log(`- ${domain.domain} (${domain.branch})`);
          if (domain.ZUID) {
            console.log(`  ZUID: ${domain.ZUID}`);
          }
        });
      }

      process.exit(0);
    } catch (error) {
      console.error('\n✗ Error:', error.message);
      process.exit(1);
    }
  });

// Add single domain
program
  .command('add')
  .description('Add a domain to an instance')
  .argument('<instance-zuid>', 'Instance ZUID')
  .argument('<domain>', 'Domain name')
  .option('-b, --branch <branch>', 'Branch (live or dev)', 'live')
  .action(async (instanceZUID, domain, options) => {
    try {
      const manager = new ZestyManager();
      await manager.initialize();

      console.log(`Adding domain: ${domain}`);

      const result = await manager.domains.addDomain(instanceZUID, {
        domain,
        branch: options.branch
      });

      console.log('\n✓ Domain added successfully!');
      console.log('Domain:', domain);
      console.log('Branch:', options.branch);

      process.exit(0);
    } catch (error) {
      console.error('\n✗ Error:', error.message);
      process.exit(1);
    }
  });

// Add multiple domains
program
  .command('add-multiple')
  .description('Add multiple domains to an instance')
  .argument('<instance-zuid>', 'Instance ZUID')
  .argument('<domains...>', 'Domain names')
  .option('-b, --branch <branch>', 'Branch (live or dev)', 'live')
  .action(async (instanceZUID, domains, options) => {
    try {
      const manager = new ZestyManager();
      await manager.initialize();

      console.log(`Adding ${domains.length} domain(s)...`);

      const results = await manager.addDomains(instanceZUID, domains, options.branch);

      console.log('\n=== Results ===\n');
      let successCount = 0;
      let failCount = 0;

      results.forEach(result => {
        if (result.success) {
          successCount++;
          console.log(`✓ ${result.domain}`);
        } else {
          failCount++;
          console.log(`✗ ${result.domain}`);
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

// Generate subdomains
program
  .command('generate')
  .description('Generate multiple subdomain names')
  .argument('<base-name>', 'Base name for subdomains')
  .argument('<count>', 'Number of subdomains to generate')
  .action((baseName, count) => {
    try {
      const manager = new ZestyManager();
      const subdomains = manager.domains?.generateSubdomains(baseName, parseInt(count)) || [];

      console.log(`\n=== Generated ${subdomains.length} subdomain(s) ===\n`);
      subdomains.forEach(subdomain => {
        console.log(`- ${subdomain}`);
      });

      process.exit(0);
    } catch (error) {
      console.error('\n✗ Error:', error.message);
      process.exit(1);
    }
  });

// Show URL formats
program
  .command('url-formats')
  .description('Show all supported URL formats')
  .action(() => {
    try {
      const manager = new ZestyManager();
      const formats = manager.getUrlFormats();

      console.log('\n=== Zesty.io URL Formats ===\n');

      for (const [key, format] of Object.entries(formats)) {
        console.log(`${key.toUpperCase()}:`);
        console.log(`  Description: ${format.description}`);
        console.log(`  Format: ${format.format}`);
        console.log(`  Example: ${format.example}`);
        console.log('');
      }

      process.exit(0);
    } catch (error) {
      console.error('\n✗ Error:', error.message);
      process.exit(1);
    }
  });

// Delete domain
program
  .command('delete')
  .description('Delete a domain from an instance')
  .argument('<instance-zuid>', 'Instance ZUID')
  .argument('<domain-zuid>', 'Domain ZUID')
  .action(async (instanceZUID, domainZUID) => {
    try {
      const manager = new ZestyManager();
      await manager.initialize();

      console.log(`Deleting domain: ${domainZUID}`);

      await manager.domains.deleteDomain(instanceZUID, domainZUID);

      console.log('\n✓ Domain deleted successfully!');

      process.exit(0);
    } catch (error) {
      console.error('\n✗ Error:', error.message);
      process.exit(1);
    }
  });

program.parse();

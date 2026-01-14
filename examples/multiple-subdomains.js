/**
 * Multiple Subdomains Example: Generate and add many subdomains to an instance
 */

import ZestyManager from '../src/index.js';

async function main() {
  try {
    const manager = new ZestyManager();
    await manager.initialize();

    // Replace with your instance ZUID or create a new instance
    let instanceZUID = process.argv[2];

    if (!instanceZUID) {
      console.log('Creating new instance...');
      const instance = await manager.createInstance('Multi-Subdomain Site');
      instanceZUID = instance.data.ZUID;
      console.log('Instance created:', instanceZUID);
    }

    // Generate multiple subdomains
    console.log('\nGenerating subdomains...');
    const baseName = 'myproject';
    const count = 20; // Number of subdomains to create

    const subdomains = manager.domains.generateSubdomains(baseName, count);

    console.log(`Generated ${subdomains.length} subdomains:`);
    subdomains.forEach((domain, index) => {
      console.log(`  ${index + 1}. ${domain}`);
    });

    // Add all subdomains to the instance
    console.log('\nAdding subdomains to instance...');
    const results = await manager.addDomains(instanceZUID, subdomains, 'live');

    // Summary
    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;

    console.log('\n=== Summary ===');
    console.log(`✓ Successfully added: ${successful}`);
    console.log(`✗ Failed: ${failed}`);

    if (failed > 0) {
      console.log('\nFailed domains:');
      results.filter(r => !r.success).forEach(result => {
        console.log(`  - ${result.domain}: ${result.error}`);
      });
    }

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();

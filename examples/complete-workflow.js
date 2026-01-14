/**
 * Complete Workflow Example: Create instance, upload files, and add multiple domains
 */

import ZestyManager from '../src/index.js';

async function main() {
  try {
    const manager = new ZestyManager();

    // Complete workflow configuration
    const config = {
      instanceName: 'My Complete Website',
      instanceOptions: {
        // Optional: blueprintZUID: '6-xyz123',
        // Optional: ecoZUID: '7-abc456'
      },
      filePaths: [
        // Add your file paths here
        // './images/logo.png',
        // './images/hero.jpg',
        // './pages/index.html',
        // './pages/about.html'
      ],
      uploadOptions: {
        title: 'Website Assets'
      },
      domains: [
        // Add your desired domains here
        // 'production.zesty.dev',
        // 'staging.zesty.dev'
      ],
      branch: 'live'
    };

    // Execute complete workflow
    const result = await manager.completeWorkflow(config);

    console.log('\n=== Workflow Summary ===');
    console.log('Instance ZUID:', result.instanceZUID);
    console.log('Manager URL:', `https://${result.instanceZUID}.manager.zesty.io`);
    console.log('API URL:', `https://${result.instanceZUID}.api.zesty.io/v1`);

  } catch (error) {
    console.error('Workflow Error:', error.message);
    process.exit(1);
  }
}

main();

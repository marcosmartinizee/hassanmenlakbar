/**
 * Basic Example: Create Instance and Upload Files
 */

import ZestyManager from '../src/index.js';

async function main() {
  try {
    // Initialize manager
    console.log('Initializing Zesty Manager...');
    const manager = new ZestyManager();
    await manager.initialize();

    // Create a new instance
    console.log('\nCreating new instance...');
    const instance = await manager.createInstance('My Test Instance');
    console.log('Instance created:', instance.data.ZUID);
    console.log('Manager URL:', `https://${instance.data.ZUID}.manager.zesty.io`);

    // Upload a file (example - update path to your file)
    console.log('\nUploading files...');
    const instanceZUID = instance.data.ZUID;

    // Example file paths - replace with your actual files
    const filesToUpload = [
      './examples/sample-photo.jpg',
      './examples/sample.html'
    ];

    const uploadResults = await manager.uploadFiles(instanceZUID, filesToUpload);

    console.log('\nUpload Results:');
    uploadResults.forEach(result => {
      if (result.success) {
        console.log(`✓ ${result.file} uploaded successfully`);
        console.log(`  URL: ${result.data?.url}`);
      } else {
        console.log(`✗ ${result.file} failed: ${result.error}`);
      }
    });

    // Add domains
    console.log('\nAdding domains...');
    const domains = [
      'mysite.zesty.dev',
      'mysite-staging.zesty.dev'
    ];

    const domainResults = await manager.addDomains(instanceZUID, domains);

    console.log('\nDomain Results:');
    domainResults.forEach(result => {
      if (result.success) {
        console.log(`✓ ${result.domain} added successfully`);
      } else {
        console.log(`✗ ${result.domain} failed: ${result.error}`);
      }
    });

    console.log('\n✓ Example completed successfully!');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();

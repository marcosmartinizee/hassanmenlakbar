/**
 * Zesty.io Instance Manager - Main Application
 * Complete solution for creating instances, uploading files, and managing domains
 */

import ZestyAuth from './api/auth.js';
import ZestyInstances from './api/instances.js';
import ZestyMedia from './api/media.js';
import ZestyDomains from './api/domains.js';

class ZestyManager {
  constructor() {
    this.auth = new ZestyAuth();
    this.instances = null;
    this.media = null;
    this.domains = null;
    this.isAuthenticated = false;
  }

  /**
   * Initialize the manager with authentication
   */
  async initialize() {
    try {
      console.log('Initializing Zesty.io Manager...');

      // Check if token exists, otherwise login
      if (!this.auth.token) {
        console.log('No token found, logging in...');
        await this.auth.login();
      }

      // Verify token
      await this.auth.verifyToken();
      this.isAuthenticated = true;

      // Initialize API modules
      this.instances = new ZestyInstances(this.auth);
      this.media = new ZestyMedia(this.auth);
      this.domains = new ZestyDomains(this.auth);

      console.log('Successfully authenticated!');
      return true;
    } catch (error) {
      console.error('Initialization failed:', error.message);
      throw error;
    }
  }

  /**
   * Create a new instance
   */
  async createInstance(name, options = {}) {
    if (!this.isAuthenticated) {
      await this.initialize();
    }

    return await this.instances.createInstance({
      name,
      ...options
    });
  }

  /**
   * Upload files to an instance
   */
  async uploadFiles(instanceZUID, filePaths, options = {}) {
    if (!this.isAuthenticated) {
      await this.initialize();
    }

    return await this.media.uploadMultipleFiles(instanceZUID, filePaths, options);
  }

  /**
   * Add domains to an instance
   */
  async addDomains(instanceZUID, domains, branch = 'live') {
    if (!this.isAuthenticated) {
      await this.initialize();
    }

    return await this.domains.addMultipleDomains(instanceZUID, domains, branch);
  }

  /**
   * Complete workflow: Create instance, upload files, add domains
   */
  async completeWorkflow(config) {
    console.log('\n=== Starting Complete Workflow ===\n');

    try {
      // Initialize
      await this.initialize();

      // Create instance
      console.log('Creating instance:', config.instanceName);
      const instance = await this.createInstance(config.instanceName, config.instanceOptions);
      console.log('Instance created:', instance.data.ZUID);

      const instanceZUID = instance.data.ZUID;

      // Upload files if provided
      if (config.filePaths && config.filePaths.length > 0) {
        console.log('\nUploading files...');
        const uploadResults = await this.uploadFiles(instanceZUID, config.filePaths, config.uploadOptions);
        console.log('Upload results:', uploadResults);
      }

      // Add domains if provided
      if (config.domains && config.domains.length > 0) {
        console.log('\nAdding domains...');
        const domainResults = await this.addDomains(instanceZUID, config.domains, config.branch);
        console.log('Domain results:', domainResults);
      }

      console.log('\n=== Workflow Completed Successfully ===\n');

      return {
        instance,
        instanceZUID
      };
    } catch (error) {
      console.error('Workflow failed:', error.message);
      throw error;
    }
  }

  /**
   * Get all instances
   */
  async listInstances() {
    if (!this.isAuthenticated) {
      await this.initialize();
    }

    return await this.instances.getInstances();
  }

  /**
   * Get URL formats documentation
   */
  getUrlFormats() {
    return this.domains?.getUrlFormats() || {};
  }
}

export default ZestyManager;

// Example usage
if (import.meta.url === `file://${process.argv[1]}`) {
  const manager = new ZestyManager();

  manager.initialize()
    .then(() => {
      console.log('\nZesty.io Manager initialized successfully!');
      console.log('\nAvailable URL formats:');
      console.log(JSON.stringify(manager.getUrlFormats(), null, 2));
    })
    .catch(error => {
      console.error('Error:', error.message);
      process.exit(1);
    });
}

/**
 * Zesty.io Domains API Module
 * Handles subdomain and custom domain management
 */

import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class ZestyDomains {
  constructor(auth) {
    this.auth = auth;
    this.accountsApiUrl = process.env.ZESTY_ACCOUNTS_API || 'https://accounts.api.zesty.io/v1';
  }

  /**
   * Get all domains for an instance
   * @param {string} instanceZUID - Instance ZUID
   * @returns {Promise<Array>} List of domains
   */
  async getDomains(instanceZUID) {
    try {
      const response = await axios.get(
        `${this.accountsApiUrl}/instances/${instanceZUID}/domains`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`Failed to get domains: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Add a domain to an instance
   * @param {string} instanceZUID - Instance ZUID
   * @param {Object} domainData - Domain configuration
   * @returns {Promise<Object>} Created domain data
   */
  async addDomain(instanceZUID, domainData) {
    try {
      const response = await axios.post(
        `${this.accountsApiUrl}/instances/${instanceZUID}/domains`,
        {
          domain: domainData.domain,
          branch: domainData.branch || 'live' // live or dev
        },
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to add domain: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Add multiple domains/subdomains to an instance
   * @param {string} instanceZUID - Instance ZUID
   * @param {Array<string>} domains - Array of domain names
   * @param {string} branch - Branch to use (live or dev)
   * @returns {Promise<Array>} Array of results
   */
  async addMultipleDomains(instanceZUID, domains, branch = 'live') {
    const results = [];

    for (const domain of domains) {
      try {
        const result = await this.addDomain(instanceZUID, { domain, branch });
        results.push({
          success: true,
          domain,
          data: result
        });
      } catch (error) {
        results.push({
          success: false,
          domain,
          error: error.message
        });
      }
    }

    return results;
  }

  /**
   * Update a domain
   * @param {string} instanceZUID - Instance ZUID
   * @param {string} domainZUID - Domain ZUID
   * @param {Object} updateData - Data to update
   * @returns {Promise<Object>} Updated domain data
   */
  async updateDomain(instanceZUID, domainZUID, updateData) {
    try {
      const response = await axios.put(
        `${this.accountsApiUrl}/instances/${instanceZUID}/domains/${domainZUID}`,
        updateData,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to update domain: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Delete a domain
   * @param {string} instanceZUID - Instance ZUID
   * @param {string} domainZUID - Domain ZUID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deleteDomain(instanceZUID, domainZUID) {
    try {
      const response = await axios.delete(
        `${this.accountsApiUrl}/instances/${instanceZUID}/domains/${domainZUID}`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete domain: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Generate zesty.dev subdomain variations
   * @param {string} baseName - Base name for subdomains
   * @param {number} count - Number of subdomains to generate
   * @returns {Array<string>} Array of subdomain names
   */
  generateSubdomains(baseName, count) {
    const subdomains = [];
    const sanitizedBase = baseName.toLowerCase().replace(/[^a-z0-9-]/g, '-');

    for (let i = 1; i <= count; i++) {
      subdomains.push(`${sanitizedBase}-${i}.zesty.dev`);
    }

    return subdomains;
  }

  /**
   * Get URL formats supported by Zesty.io
   * @returns {Object} URL format documentation
   */
  getUrlFormats() {
    return {
      default: {
        description: 'Default Zesty.dev domain',
        format: '{instance-hash}.zesty.dev',
        example: '8-abc123def.zesty.dev'
      },
      vanity: {
        description: 'Vanity Zesty.dev subdomain',
        format: '{custom-name}.zesty.dev',
        example: 'my-site.zesty.dev'
      },
      preview: {
        description: 'Preview URL for development',
        format: '{instance-hash}-dev.zesty.dev',
        example: '8-abc123def-dev.zesty.dev'
      },
      custom: {
        description: 'Custom domain',
        format: '{your-domain}.{tld}',
        example: 'www.example.com'
      },
      api: {
        description: 'Instance API endpoint',
        format: 'https://{INSTANCE_ZUID}.api.zesty.io/v1',
        example: 'https://8-abc123def.api.zesty.io/v1'
      },
      media: {
        description: 'Media CDN URL',
        format: 'https://{cdn-hash}.zestyio.com/{file-path}',
        example: 'https://abc123.zestyio.com/image.jpg'
      },
      manager: {
        description: 'Manager UI URL',
        format: 'https://{INSTANCE_ZUID}.manager.zesty.io',
        example: 'https://8-abc123def.manager.zesty.io'
      }
    };
  }

  /**
   * Validate domain format
   * @param {string} domain - Domain to validate
   * @returns {Object} Validation result
   */
  validateDomain(domain) {
    const domainRegex = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;

    if (!domain) {
      return { valid: false, error: 'Domain cannot be empty' };
    }

    if (!domainRegex.test(domain)) {
      return { valid: false, error: 'Invalid domain format' };
    }

    if (domain.length > 253) {
      return { valid: false, error: 'Domain name too long (max 253 characters)' };
    }

    return { valid: true };
  }
}

export default ZestyDomains;

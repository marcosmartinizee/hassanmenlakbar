import axios from 'axios';
import { API_CONFIG, getAuthHeaders } from '../config/api.js';

/**
 * Domain Management Service for Zesty.io
 * Handles subdomains and custom domains
 */
export class DomainService {
  /**
   * Add domain to instance
   * @param {string} instanceZuid - Instance ZUID
   * @param {object} domainData - Domain configuration
   * @param {string} domainData.domain - Domain name (e.g., 'mysite.zesty.dev' or 'example.com')
   * @param {string} domainData.branch - Branch ('live' or 'dev')
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Created domain data
   */
  static async addDomain(instanceZuid, domainData, token = null) {
    try {
      const response = await axios.post(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${instanceZuid}/domains`,
        domainData,
        {
          headers: getAuthHeaders(token),
        }
      );
      
      return {
        success: true,
        data: response.data,
        zuid: response.data.ZUID || response.data.data?.ZUID,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message,
        details: error.response?.data,
      };
    }
  }

  /**
   * List all domains for an instance
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} List of domains
   */
  static async listDomains(instanceZuid, token = null) {
    try {
      const response = await axios.get(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${instanceZuid}/domains`,
        {
          headers: getAuthHeaders(token),
        }
      );
      
      return {
        success: true,
        data: response.data.data || response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message,
      };
    }
  }

  /**
   * Get specific domain details
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} domainZuid - Domain ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Domain details
   */
  static async getDomain(instanceZuid, domainZuid, token = null) {
    try {
      const response = await axios.get(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${instanceZuid}/domains/${domainZuid}`,
        {
          headers: getAuthHeaders(token),
        }
      );
      
      return {
        success: true,
        data: response.data.data || response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message,
      };
    }
  }

  /**
   * Update domain
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} domainZuid - Domain ZUID
   * @param {object} updateData - Data to update
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Updated domain data
   */
  static async updateDomain(instanceZuid, domainZuid, updateData, token = null) {
    try {
      const response = await axios.put(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${instanceZuid}/domains/${domainZuid}`,
        updateData,
        {
          headers: getAuthHeaders(token),
        }
      );
      
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message,
      };
    }
  }

  /**
   * Delete domain
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} domainZuid - Domain ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Deletion result
   */
  static async deleteDomain(instanceZuid, domainZuid, token = null) {
    try {
      const response = await axios.delete(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${instanceZuid}/domains/${domainZuid}`,
        {
          headers: getAuthHeaders(token),
        }
      );
      
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message,
      };
    }
  }

  /**
   * Create multiple subdomains for an instance
   * @param {string} instanceZuid - Instance ZUID
   * @param {Array<string>} subdomainNames - Array of subdomain names
   * @param {string} branch - Branch ('live' or 'dev')
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Results for all subdomains
   */
  static async createMultipleSubdomains(instanceZuid, subdomainNames, branch = 'live', token = null) {
    const results = [];
    
    for (const subdomain of subdomainNames) {
      const domainName = subdomain.endsWith('.zesty.dev') 
        ? subdomain 
        : `${subdomain}.zesty.dev`;
      
      const result = await this.addDomain(
        instanceZuid,
        {
          domain: domainName,
          branch: branch,
        },
        token
      );
      
      results.push({
        subdomain: domainName,
        ...result,
      });
    }
    
    return {
      success: true,
      results: results,
      successCount: results.filter(r => r.success).length,
      failureCount: results.filter(r => !r.success).length,
    };
  }

  /**
   * Generate subdomain name suggestions
   * @param {string} baseName - Base name for subdomain
   * @param {number} count - Number of suggestions
   * @returns {Array<string>} Array of subdomain suggestions
   */
  static generateSubdomainSuggestions(baseName, count = 5) {
    const suggestions = [];
    const sanitizedBase = baseName.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    
    suggestions.push(`${sanitizedBase}.zesty.dev`);
    suggestions.push(`${sanitizedBase}-app.zesty.dev`);
    suggestions.push(`${sanitizedBase}-site.zesty.dev`);
    suggestions.push(`${sanitizedBase}-web.zesty.dev`);
    suggestions.push(`${sanitizedBase}-${Date.now()}.zesty.dev`);
    
    return suggestions.slice(0, count);
  }
}

export default DomainService;

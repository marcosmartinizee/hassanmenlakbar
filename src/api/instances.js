/**
 * Zesty.io Instances API Module
 * Handles instance creation, management, and configuration
 */

import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class ZestyInstances {
  constructor(auth) {
    this.auth = auth;
    this.accountsApiUrl = process.env.ZESTY_ACCOUNTS_API || 'https://accounts.api.zesty.io/v1';
  }

  /**
   * Create a new Zesty.io instance
   * @param {Object} instanceData - Instance configuration
   * @returns {Promise<Object>} Created instance data
   */
  async createInstance(instanceData) {
    try {
      const response = await axios.post(
        `${this.accountsApiUrl}/instances`,
        {
          name: instanceData.name,
          blueprintZUID: instanceData.blueprintZUID || null,
          ecoZUID: instanceData.ecoZUID || null
        },
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to create instance: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Get all instances for authenticated user
   * @returns {Promise<Array>} List of instances
   */
  async getInstances() {
    try {
      const response = await axios.get(
        `${this.accountsApiUrl}/instances`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`Failed to get instances: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Get specific instance by ZUID
   * @param {string} instanceZUID - Instance ZUID
   * @returns {Promise<Object>} Instance data
   */
  async getInstance(instanceZUID) {
    try {
      const response = await axios.get(
        `${this.accountsApiUrl}/instances/${instanceZUID}`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`Failed to get instance: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Update instance settings
   * @param {string} instanceZUID - Instance ZUID
   * @param {Object} updateData - Data to update
   * @returns {Promise<Object>} Updated instance data
   */
  async updateInstance(instanceZUID, updateData) {
    try {
      const response = await axios.put(
        `${this.accountsApiUrl}/instances/${instanceZUID}`,
        updateData,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to update instance: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Delete an instance
   * @param {string} instanceZUID - Instance ZUID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deleteInstance(instanceZUID) {
    try {
      const response = await axios.delete(
        `${this.accountsApiUrl}/instances/${instanceZUID}`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete instance: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Get instance API URL
   * @param {string} instanceZUID - Instance ZUID
   * @returns {string} Instance API URL
   */
  getInstanceApiUrl(instanceZUID) {
    return `https://${instanceZUID}.api.zesty.io/v1`;
  }

  /**
   * Get content models for an instance
   * @param {string} instanceZUID - Instance ZUID
   * @returns {Promise<Array>} List of content models
   */
  async getModels(instanceZUID) {
    try {
      const instanceApiUrl = this.getInstanceApiUrl(instanceZUID);
      const response = await axios.get(
        `${instanceApiUrl}/content/models`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`Failed to get models: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Create content item in instance
   * @param {string} instanceZUID - Instance ZUID
   * @param {string} modelZUID - Model ZUID
   * @param {Object} itemData - Item data
   * @returns {Promise<Object>} Created item
   */
  async createContentItem(instanceZUID, modelZUID, itemData) {
    try {
      const instanceApiUrl = this.getInstanceApiUrl(instanceZUID);
      const response = await axios.post(
        `${instanceApiUrl}/content/models/${modelZUID}/items`,
        itemData,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to create content item: ${error.response?.data?.error || error.message}`);
    }
  }
}

export default ZestyInstances;

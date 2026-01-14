import axios from 'axios';
import { API_CONFIG, getAuthHeaders } from '../config/api.js';

/**
 * Instance Management Service for Zesty.io
 */
export class InstanceService {
  /**
   * Create a new Zesty.io instance
   * @param {object} instanceData - Instance configuration
   * @param {string} instanceData.name - Instance name
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Created instance data
   */
  static async createInstance(instanceData, token = null) {
    try {
      const response = await axios.post(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances`,
        instanceData,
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
   * List all instances
   * @param {string} token - Authentication token
   * @returns {Promise<object>} List of instances
   */
  static async listInstances(token = null) {
    try {
      const response = await axios.get(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances`,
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
   * Get specific instance details
   * @param {string} zuid - Instance ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Instance details
   */
  static async getInstance(zuid, token = null) {
    try {
      const response = await axios.get(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${zuid}`,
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
   * Update instance
   * @param {string} zuid - Instance ZUID
   * @param {object} updateData - Data to update
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Updated instance data
   */
  static async updateInstance(zuid, updateData, token = null) {
    try {
      const response = await axios.put(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${zuid}`,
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
   * Delete instance
   * @param {string} zuid - Instance ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Deletion result
   */
  static async deleteInstance(zuid, token = null) {
    try {
      const response = await axios.delete(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${zuid}`,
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
   * Get instance users
   * @param {string} zuid - Instance ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} List of instance users
   */
  static async getInstanceUsers(zuid, token = null) {
    try {
      const response = await axios.get(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${zuid}/users`,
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
   * Add user to instance
   * @param {string} zuid - Instance ZUID
   * @param {object} userData - User data (email, role)
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Result
   */
  static async addUserToInstance(zuid, userData, token = null) {
    try {
      const response = await axios.post(
        `${API_CONFIG.ACCOUNTS_API_URL}/instances/${zuid}/users`,
        userData,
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
}

export default InstanceService;

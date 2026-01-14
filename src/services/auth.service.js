import axios from 'axios';
import { API_CONFIG } from '../config/api.js';

/**
 * Authentication Service for Zesty.io
 */
export class AuthService {
  /**
   * Login to Zesty.io and get authentication token
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<object>} Authentication response with token
   */
  static async login(email, password) {
    try {
      const response = await axios.post(`${API_CONFIG.AUTH_API_URL}/login`, {
        email,
        password,
      });
      
      return {
        success: true,
        token: response.data.meta.token,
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
   * Verify authentication token
   * @param {string} token - Authentication token to verify
   * @returns {Promise<object>} Verification result
   */
  static async verifyToken(token) {
    try {
      const response = await axios.post(
        `${API_CONFIG.ACCOUNTS_API_URL}/verify`,
        {},
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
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
   * Logout from Zesty.io
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Logout result
   */
  static async logout(token) {
    try {
      const response = await axios.post(
        `${API_CONFIG.AUTH_API_URL}/logout`,
        {},
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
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

export default AuthService;

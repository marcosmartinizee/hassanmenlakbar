/**
 * Zesty.io Authentication Module
 * Handles user authentication and token management
 */

import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class ZestyAuth {
  constructor() {
    this.authApiUrl = process.env.ZESTY_AUTH_API || 'https://auth.api.zesty.io';
    this.token = process.env.ZESTY_TOKEN || null;
    this.email = process.env.ZESTY_EMAIL;
    this.password = process.env.ZESTY_PASSWORD;
  }

  /**
   * Login with email and password to get authentication token
   * @returns {Promise<string>} Authentication token
   */
  async login() {
    try {
      const response = await axios.post(`${this.authApiUrl}/login`, {
        email: this.email,
        password: this.password
      });

      if (response.data && response.data.meta && response.data.meta.token) {
        this.token = response.data.meta.token;
        return this.token;
      }

      throw new Error('Failed to retrieve token from login response');
    } catch (error) {
      throw new Error(`Authentication failed: ${error.message}`);
    }
  }

  async verifyToken() {
    try {
      const response = await axios.get(`${this.authApiUrl}/verify`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Token verification failed: ${error.response?.data?.message || error.message}`);
    }
  }

  getToken() {
    return this.token;
  }

  getHeaders() {
    return {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json'
    };
  }
}

export default ZestyAuth;

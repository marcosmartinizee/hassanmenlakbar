import dotenv from 'dotenv';

dotenv.config();

export const API_CONFIG = {
  // Accounts API - for managing instances, users, and domains
  ACCOUNTS_API_URL: process.env.ACCOUNTS_API_URL || 'https://accounts.api.zesty.io/v1',
  
  // Auth API - for authentication
  AUTH_API_URL: 'https://auth.api.zesty.io',
  
  // Instance API base (ZUID will be replaced dynamically)
  INSTANCES_API_BASE: process.env.INSTANCES_API_BASE || 'https://{ZUID}.api.zesty.io/v1',
  
  // Media API
  MEDIA_API_URL: 'https://svc.zesty.io/media-manager-service',
  
  // Authentication token
  AUTH_TOKEN: process.env.ZESTY_AUTH_TOKEN,
  
  // User email
  USER_EMAIL: process.env.ZESTY_EMAIL,
};

/**
 * Get the instance API URL for a specific ZUID
 * @param {string} zuid - The instance ZUID
 * @returns {string} The complete instance API URL
 */
export function getInstanceApiUrl(zuid) {
  return API_CONFIG.INSTANCES_API_BASE.replace('{ZUID}', zuid);
}

/**
 * Get default headers for API requests
 * @param {string} token - Optional token override
 * @returns {object} Headers object
 */
export function getAuthHeaders(token = null) {
  const authToken = token || API_CONFIG.AUTH_TOKEN;
  
  if (!authToken) {
    throw new Error('Authentication token is required. Please set ZESTY_AUTH_TOKEN in .env file');
  }
  
  return {
    'Authorization': `Bearer ${authToken}`,
    'Content-Type': 'application/json',
  };
}

/**
 * Get headers for multipart form data uploads
 * @param {string} token - Optional token override
 * @returns {object} Headers object
 */
export function getUploadHeaders(token = null) {
  const authToken = token || API_CONFIG.AUTH_TOKEN;
  
  if (!authToken) {
    throw new Error('Authentication token is required. Please set ZESTY_AUTH_TOKEN in .env file');
  }
  
  return {
    'Authorization': `Bearer ${authToken}`,
    // Content-Type will be set automatically by form-data
  };
}

export default API_CONFIG;

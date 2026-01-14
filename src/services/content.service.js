import axios from 'axios';
import { getInstanceApiUrl, getAuthHeaders } from '../config/api.js';

/**
 * Content Management Service for Zesty.io
 * Handles HTML files (views) and content items
 */
export class ContentService {
  /**
   * Create or update an HTML view
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} htmlContent - HTML content
   * @param {object} options - View options
   * @param {string} options.fileName - File name
   * @param {string} options.path - URL path
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Created/updated view data
   */
  static async createHtmlView(instanceZuid, htmlContent, options = {}, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      
      const viewData = {
        code: htmlContent,
        fileName: options.fileName || 'index.html',
        path: options.path || '/',
        type: 'html',
      };
      
      const response = await axios.post(
        `${apiUrl}/web/views`,
        viewData,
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
   * Update existing HTML view
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} viewZuid - View ZUID
   * @param {string} htmlContent - HTML content
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Updated view data
   */
  static async updateHtmlView(instanceZuid, viewZuid, htmlContent, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      
      const response = await axios.put(
        `${apiUrl}/web/views/${viewZuid}`,
        {
          code: htmlContent,
        },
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
   * List all views
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} List of views
   */
  static async listViews(instanceZuid, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.get(
        `${apiUrl}/web/views`,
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
   * Get specific view
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} viewZuid - View ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} View details
   */
  static async getView(instanceZuid, viewZuid, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.get(
        `${apiUrl}/web/views/${viewZuid}`,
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
   * Delete view
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} viewZuid - View ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Deletion result
   */
  static async deleteView(instanceZuid, viewZuid, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.delete(
        `${apiUrl}/web/views/${viewZuid}`,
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
   * Publish view
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} viewZuid - View ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Publishing result
   */
  static async publishView(instanceZuid, viewZuid, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.post(
        `${apiUrl}/web/views/${viewZuid}/publishings`,
        {},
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
   * Upload HTML file from local path
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} filePath - Local HTML file path
   * @param {object} options - Upload options
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Upload result
   */
  static async uploadHtmlFile(instanceZuid, filePath, options = {}, token = null) {
    try {
      const fs = await import('fs');
      const path = await import('path');
      
      if (!fs.existsSync(filePath)) {
        return {
          success: false,
          error: `File not found: ${filePath}`,
        };
      }
      
      const htmlContent = fs.readFileSync(filePath, 'utf-8');
      const fileName = options.fileName || path.basename(filePath);
      
      return await this.createHtmlView(
        instanceZuid,
        htmlContent,
        {
          fileName: fileName,
          path: options.path || `/${fileName.replace('.html', '')}`,
        },
        token
      );
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Upload multiple HTML files
   * @param {string} instanceZuid - Instance ZUID
   * @param {Array<string>} filePaths - Array of HTML file paths
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Upload results
   */
  static async uploadMultipleHtmlFiles(instanceZuid, filePaths, token = null) {
    const results = [];
    
    for (const filePath of filePaths) {
      const result = await this.uploadHtmlFile(instanceZuid, filePath, {}, token);
      
      results.push({
        file: filePath,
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
}

export default ContentService;

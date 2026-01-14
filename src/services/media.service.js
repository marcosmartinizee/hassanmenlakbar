import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import { getInstanceApiUrl, getUploadHeaders, getAuthHeaders } from '../config/api.js';

/**
 * Media Management Service for Zesty.io
 * Handles file uploads (images, documents, etc.)
 */
export class MediaService {
  /**
   * Upload a file to Zesty.io instance
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} filePath - Local file path
   * @param {object} options - Upload options
   * @param {string} options.title - File title
   * @param {string} options.binId - Media bin ID (optional)
   * @param {string} options.groupId - Media group ID (optional)
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Upload result
   */
  static async uploadFile(instanceZuid, filePath, options = {}, token = null) {
    try {
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        return {
          success: false,
          error: `File not found: ${filePath}`,
        };
      }

      const fileName = path.basename(filePath);
      const fileStream = fs.createReadStream(filePath);
      const stats = fs.statSync(filePath);
      
      // Create form data
      const formData = new FormData();
      formData.append('file', fileStream, {
        filename: fileName,
        knownLength: stats.size,
      });
      
      if (options.title) {
        formData.append('title', options.title);
      }
      
      if (options.binId) {
        formData.append('bin_id', options.binId);
      }
      
      if (options.groupId) {
        formData.append('group_id', options.groupId);
      }

      const apiUrl = getInstanceApiUrl(instanceZuid);
      const headers = getUploadHeaders(token);
      
      // Remove Content-Type to let form-data set it with boundary
      delete headers['Content-Type'];
      
      const response = await axios.post(
        `${apiUrl}/media`,
        formData,
        {
          headers: {
            ...headers,
            ...formData.getHeaders(),
          },
          maxContentLength: Infinity,
          maxBodyLength: Infinity,
        }
      );
      
      return {
        success: true,
        data: response.data,
        fileUrl: response.data.url || response.data.data?.url,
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
   * Upload multiple files
   * @param {string} instanceZuid - Instance ZUID
   * @param {Array<string>} filePaths - Array of file paths
   * @param {object} options - Upload options
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Upload results
   */
  static async uploadMultipleFiles(instanceZuid, filePaths, options = {}, token = null) {
    const results = [];
    
    for (const filePath of filePaths) {
      const fileName = path.basename(filePath);
      const fileOptions = {
        ...options,
        title: options.title || fileName,
      };
      
      const result = await this.uploadFile(instanceZuid, filePath, fileOptions, token);
      
      results.push({
        file: fileName,
        path: filePath,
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
   * List all media files
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} List of media files
   */
  static async listMedia(instanceZuid, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.get(
        `${apiUrl}/media`,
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
   * Get specific media file
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} mediaId - Media file ID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Media file details
   */
  static async getMedia(instanceZuid, mediaId, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.get(
        `${apiUrl}/media/${mediaId}`,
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
   * Delete media file
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} mediaId - Media file ID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Deletion result
   */
  static async deleteMedia(instanceZuid, mediaId, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.delete(
        `${apiUrl}/media/${mediaId}`,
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
   * List media bins (folders)
   * @param {string} instanceZuid - Instance ZUID
   * @param {string} token - Authentication token
   * @returns {Promise<object>} List of media bins
   */
  static async listMediaBins(instanceZuid, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.get(
        `${apiUrl}/media/bins`,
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
   * Create media bin (folder)
   * @param {string} instanceZuid - Instance ZUID
   * @param {object} binData - Bin configuration
   * @param {string} token - Authentication token
   * @returns {Promise<object>} Created bin data
   */
  static async createMediaBin(instanceZuid, binData, token = null) {
    try {
      const apiUrl = getInstanceApiUrl(instanceZuid);
      const response = await axios.post(
        `${apiUrl}/media/bins`,
        binData,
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
      };
    }
  }
}

export default MediaService;

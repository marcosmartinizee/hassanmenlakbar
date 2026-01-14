/**
 * Zesty.io Media API Module
 * Handles file uploads (photos, HTML, documents) to Zesty.io instances
 */

import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

class ZestyMedia {
  constructor(auth) {
    this.auth = auth;
    this.mediaApiUrl = process.env.ZESTY_MEDIA_MANAGER_API || 'https://media-manager.api.zesty.io';
  }

  /**
   * Upload a file to Zesty.io media library
   * @param {string} instanceZUID - Instance ZUID
   * @param {string} filePath - Path to file to upload
   * @param {Object} options - Upload options (binId, groupId, title)
   * @returns {Promise<Object>} Uploaded file data
   */
  async uploadFile(instanceZUID, filePath, options = {}) {
    try {
      const fileName = path.basename(filePath);
      const fileType = this.getMimeType(filePath);

      const formData = new FormData();
      formData.append('file', fs.createReadStream(filePath));
      formData.append('fileName', fileName);
      formData.append('fileType', fileType);
      formData.append('title', options.title || fileName);

      if (options.binId) {
        formData.append('binId', options.binId);
      }

      if (options.groupId) {
        formData.append('groupId', options.groupId);
      }

      const response = await axios.post(
        `${this.mediaApiUrl}/${instanceZUID}/files`,
        formData,
        {
          headers: {
            ...this.auth.getHeaders(),
            ...formData.getHeaders()
          },
          maxContentLength: Infinity,
          maxBodyLength: Infinity
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to upload file: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Upload multiple files
   * @param {string} instanceZUID - Instance ZUID
   * @param {Array<string>} filePaths - Array of file paths
   * @param {Object} options - Upload options
   * @returns {Promise<Array>} Array of upload results
   */
  async uploadMultipleFiles(instanceZUID, filePaths, options = {}) {
    const results = [];

    for (const filePath of filePaths) {
      try {
        const result = await this.uploadFile(instanceZUID, filePath, options);
        results.push({
          success: true,
          file: filePath,
          data: result
        });
      } catch (error) {
        results.push({
          success: false,
          file: filePath,
          error: error.message
        });
      }
    }

    return results;
  }

  /**
   * Get media bins for an instance
   * @param {string} instanceZUID - Instance ZUID
   * @returns {Promise<Array>} List of media bins
   */
  async getBins(instanceZUID) {
    try {
      const response = await axios.get(
        `${this.mediaApiUrl}/${instanceZUID}/bins`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`Failed to get media bins: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Create a media bin
   * @param {string} instanceZUID - Instance ZUID
   * @param {string} name - Bin name
   * @returns {Promise<Object>} Created bin data
   */
  async createBin(instanceZUID, name) {
    try {
      const response = await axios.post(
        `${this.mediaApiUrl}/${instanceZUID}/bins`,
        { name },
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to create media bin: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Get media groups for an instance
   * @param {string} instanceZUID - Instance ZUID
   * @returns {Promise<Array>} List of media groups
   */
  async getGroups(instanceZUID) {
    try {
      const response = await axios.get(
        `${this.mediaApiUrl}/${instanceZUID}/groups`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`Failed to get media groups: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Get all files in media library
   * @param {string} instanceZUID - Instance ZUID
   * @returns {Promise<Array>} List of files
   */
  async getFiles(instanceZUID) {
    try {
      const response = await axios.get(
        `${this.mediaApiUrl}/${instanceZUID}/files`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`Failed to get files: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Delete a file from media library
   * @param {string} instanceZUID - Instance ZUID
   * @param {string} fileZUID - File ZUID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deleteFile(instanceZUID, fileZUID) {
    try {
      const response = await axios.delete(
        `${this.mediaApiUrl}/${instanceZUID}/files/${fileZUID}`,
        {
          headers: this.auth.getHeaders()
        }
      );

      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete file: ${error.response?.data?.error || error.message}`);
    }
  }

  /**
   * Get MIME type from file extension
   * @param {string} filePath - File path
   * @returns {string} MIME type
   */
  getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.svg': 'image/svg+xml',
      '.webp': 'image/webp',
      '.html': 'text/html',
      '.htm': 'text/html',
      '.css': 'text/css',
      '.js': 'application/javascript',
      '.json': 'application/json',
      '.pdf': 'application/pdf',
      '.xml': 'application/xml',
      '.txt': 'text/plain',
      '.md': 'text/markdown',
      '.mp4': 'video/mp4',
      '.mp3': 'audio/mpeg',
      '.zip': 'application/zip',
      '.woff': 'font/woff',
      '.woff2': 'font/woff2',
      '.ttf': 'font/ttf',
      '.otf': 'font/otf'
    };

    return mimeTypes[ext] || 'application/octet-stream';
  }
}

export default ZestyMedia;

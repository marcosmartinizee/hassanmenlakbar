#!/usr/bin/env node

import { AuthService } from './services/auth.service.js';
import { InstanceService } from './services/instance.service.js';
import { DomainService } from './services/domain.service.js';
import { MediaService } from './services/media.service.js';
import { ContentService } from './services/content.service.js';
import { Logger } from './utils/logger.js';
import { API_CONFIG } from './config/api.js';

/**
 * Zesty.io Instance Manager
 * Complete application for managing instances, uploading files, and managing subdomains
 */
class ZestyInstanceManager {
  constructor() {
    this.token = API_CONFIG.AUTH_TOKEN;
  }

  /**
   * Verify authentication
   */
  async verifyAuth() {
    Logger.header('Verificando Autenticación');
    
    if (!this.token) {
      Logger.error('Token de autenticación no encontrado');
      Logger.info('Por favor, configura ZESTY_AUTH_TOKEN en el archivo .env');
      return false;
    }

    const result = await AuthService.verifyToken(this.token);
    
    if (result.success) {
      Logger.success('Autenticación verificada correctamente');
      return true;
    } else {
      Logger.error('Error al verificar autenticación', result.error);
      return false;
    }
  }

  /**
   * List all instances
   */
  async listInstances() {
    Logger.header('Listando Instancias');
    
    const result = await InstanceService.listInstances(this.token);
    
    if (result.success) {
      Logger.success(`Se encontraron ${result.data.length} instancias`);
      
      result.data.forEach((instance, index) => {
        console.log(`\n${index + 1}. ${instance.name || 'Sin nombre'}`);
        console.log(`   ZUID: ${instance.ZUID}`);
        console.log(`   Creada: ${instance.createdAt || 'N/A'}`);
      });
      
      return result.data;
    } else {
      Logger.error('Error al listar instancias', result.error);
      return [];
    }
  }

  /**
   * Create a new instance
   */
  async createInstance(name) {
    Logger.header('Creando Nueva Instancia');
    Logger.info(`Nombre: ${name}`);
    
    const result = await InstanceService.createInstance(
      { name: name },
      this.token
    );
    
    if (result.success) {
      Logger.success('Instancia creada exitosamente');
      Logger.info(`ZUID: ${result.zuid}`);
      return result;
    } else {
      Logger.error('Error al crear instancia', result.error);
      return result;
    }
  }

  /**
   * Add multiple subdomains to an instance
   */
  async addSubdomains(instanceZuid, subdomains, branch = 'live') {
    Logger.header('Agregando Subdominios');
    Logger.info(`Instancia: ${instanceZuid}`);
    Logger.info(`Subdominios: ${subdomains.length}`);
    Logger.info(`Branch: ${branch}`);
    
    const result = await DomainService.createMultipleSubdomains(
      instanceZuid,
      subdomains,
      branch,
      this.token
    );
    
    Logger.separator();
    Logger.info(`Exitosos: ${result.successCount}`);
    Logger.info(`Fallidos: ${result.failureCount}`);
    
    result.results.forEach((res, index) => {
      if (res.success) {
        Logger.success(`${index + 1}. ${res.subdomain}`);
      } else {
        Logger.error(`${index + 1}. ${res.subdomain}`, res.error);
      }
    });
    
    return result;
  }

  /**
   * Upload files (images, documents, etc.)
   */
  async uploadFiles(instanceZuid, filePaths) {
    Logger.header('Subiendo Archivos');
    Logger.info(`Instancia: ${instanceZuid}`);
    Logger.info(`Archivos: ${filePaths.length}`);
    
    const result = await MediaService.uploadMultipleFiles(
      instanceZuid,
      filePaths,
      {},
      this.token
    );
    
    Logger.separator();
    Logger.info(`Exitosos: ${result.successCount}`);
    Logger.info(`Fallidos: ${result.failureCount}`);
    
    result.results.forEach((res, index) => {
      if (res.success) {
        Logger.success(`${index + 1}. ${res.file}`);
        if (res.fileUrl) {
          console.log(`   URL: ${res.fileUrl}`);
        }
      } else {
        Logger.error(`${index + 1}. ${res.file}`, res.error);
      }
    });
    
    return result;
  }

  /**
   * Upload HTML files
   */
  async uploadHtmlFiles(instanceZuid, htmlFilePaths) {
    Logger.header('Subiendo Archivos HTML');
    Logger.info(`Instancia: ${instanceZuid}`);
    Logger.info(`Archivos HTML: ${htmlFilePaths.length}`);
    
    const result = await ContentService.uploadMultipleHtmlFiles(
      instanceZuid,
      htmlFilePaths,
      this.token
    );
    
    Logger.separator();
    Logger.info(`Exitosos: ${result.successCount}`);
    Logger.info(`Fallidos: ${result.failureCount}`);
    
    result.results.forEach((res, index) => {
      if (res.success) {
        Logger.success(`${index + 1}. ${res.file}`);
        if (res.zuid) {
          console.log(`   ZUID: ${res.zuid}`);
        }
      } else {
        Logger.error(`${index + 1}. ${res.file}`, res.error);
      }
    });
    
    return result;
  }

  /**
   * List domains for an instance
   */
  async listDomains(instanceZuid) {
    Logger.header('Listando Dominios');
    Logger.info(`Instancia: ${instanceZuid}`);
    
    const result = await DomainService.listDomains(instanceZuid, this.token);
    
    if (result.success) {
      Logger.success(`Se encontraron ${result.data.length} dominios`);
      
      result.data.forEach((domain, index) => {
        console.log(`\n${index + 1}. ${domain.domain}`);
        console.log(`   ZUID: ${domain.ZUID}`);
        console.log(`   Branch: ${domain.branch || 'N/A'}`);
      });
      
      return result.data;
    } else {
      Logger.error('Error al listar dominios', result.error);
      return [];
    }
  }

  /**
   * Complete workflow: Create instance, add subdomains, upload files
   */
  async completeWorkflow(config) {
    Logger.header('FLUJO COMPLETO DE TRABAJO');
    
    // 1. Verify authentication
    const authValid = await this.verifyAuth();
    if (!authValid) {
      return { success: false, error: 'Autenticación fallida' };
    }
    
    Logger.separator();
    
    // 2. Create instance
    let instanceZuid = config.instanceZuid;
    
    if (!instanceZuid && config.instanceName) {
      const instanceResult = await this.createInstance(config.instanceName);
      if (!instanceResult.success) {
        return { success: false, error: 'No se pudo crear la instancia' };
      }
      instanceZuid = instanceResult.zuid;
      Logger.separator();
    }
    
    if (!instanceZuid) {
      Logger.error('Se requiere instanceZuid o instanceName');
      return { success: false, error: 'ZUID de instancia requerido' };
    }
    
    // 3. Add subdomains
    if (config.subdomains && config.subdomains.length > 0) {
      await this.addSubdomains(instanceZuid, config.subdomains, config.branch || 'live');
      Logger.separator();
    }
    
    // 4. Upload media files
    if (config.mediaFiles && config.mediaFiles.length > 0) {
      await this.uploadFiles(instanceZuid, config.mediaFiles);
      Logger.separator();
    }
    
    // 5. Upload HTML files
    if (config.htmlFiles && config.htmlFiles.length > 0) {
      await this.uploadHtmlFiles(instanceZuid, config.htmlFiles);
      Logger.separator();
    }
    
    Logger.success('Flujo de trabajo completado');
    
    return {
      success: true,
      instanceZuid: instanceZuid,
    };
  }
}

/**
 * Main execution
 */
async function main() {
  const manager = new ZestyInstanceManager();
  
  // Example usage - modify this configuration as needed
  const config = {
    // Option 1: Use existing instance
    instanceZuid: process.env.INSTANCE_ZUID || null,
    
    // Option 2: Create new instance
    instanceName: process.env.INSTANCE_NAME || 'Mi Nueva Instancia',
    
    // Subdomains to create
    subdomains: [
      'miapp',
      'miapp-dev',
      'miapp-staging',
    ],
    
    // Branch for subdomains ('live' or 'dev')
    branch: 'live',
    
    // Media files to upload (images, documents, etc.)
    mediaFiles: [
      // Add your file paths here
      // Example: './images/logo.png',
      // Example: './documents/manual.pdf',
    ],
    
    // HTML files to upload
    htmlFiles: [
      // Add your HTML file paths here
      // Example: './pages/index.html',
      // Example: './pages/about.html',
    ],
  };
  
  // Check if running with command line arguments
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    // Run complete workflow
    await manager.completeWorkflow(config);
  } else {
    // Handle specific commands
    const command = args[0];
    
    switch (command) {
      case 'list':
        await manager.listInstances();
        break;
        
      case 'create':
        if (args[1]) {
          await manager.createInstance(args[1]);
        } else {
          Logger.error('Uso: npm start create <nombre-instancia>');
        }
        break;
        
      case 'domains':
        if (args[1]) {
          await manager.listDomains(args[1]);
        } else {
          Logger.error('Uso: npm start domains <instance-zuid>');
        }
        break;
        
      case 'verify':
        await manager.verifyAuth();
        break;
        
      default:
        Logger.info('Comandos disponibles:');
        console.log('  npm start              - Ejecutar flujo completo');
        console.log('  npm start list         - Listar instancias');
        console.log('  npm start create <name> - Crear instancia');
        console.log('  npm start domains <zuid> - Listar dominios');
        console.log('  npm start verify       - Verificar autenticación');
    }
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(error => {
    Logger.error('Error fatal', error.message);
    process.exit(1);
  });
}

export default ZestyInstanceManager;
export { ZestyInstanceManager };

#!/usr/bin/env node

import { ZestyInstanceManager } from './index.js';
import { Logger } from './utils/logger.js';
import fs from 'fs';
import path from 'path';

/**
 * Test suite for Zesty.io Instance Manager
 */
class ZestyTester {
  constructor() {
    this.manager = new ZestyInstanceManager();
    this.testResults = [];
  }

  /**
   * Run a test
   */
  async runTest(name, testFn) {
    Logger.header(`TEST: ${name}`);
    
    try {
      const result = await testFn();
      
      if (result.success) {
        Logger.success(`Test pasado: ${name}`);
        this.testResults.push({ name, passed: true });
      } else {
        Logger.error(`Test fallido: ${name}`, result.error);
        this.testResults.push({ name, passed: false, error: result.error });
      }
    } catch (error) {
      Logger.error(`Test con error: ${name}`, error.message);
      this.testResults.push({ name, passed: false, error: error.message });
    }
    
    Logger.separator();
  }

  /**
   * Test authentication
   */
  async testAuth() {
    await this.runTest('Verificación de Autenticación', async () => {
      const isValid = await this.manager.verifyAuth();
      return { success: isValid };
    });
  }

  /**
   * Test listing instances
   */
  async testListInstances() {
    await this.runTest('Listar Instancias', async () => {
      const instances = await this.manager.listInstances();
      return { 
        success: Array.isArray(instances),
        data: instances,
      };
    });
  }

  /**
   * Test creating instance
   */
  async testCreateInstance() {
    await this.runTest('Crear Instancia de Prueba', async () => {
      const testName = `test-instance-${Date.now()}`;
      const result = await this.manager.createInstance(testName);
      
      if (result.success) {
        // Store for cleanup
        this.testInstanceZuid = result.zuid;
      }
      
      return result;
    });
  }

  /**
   * Test adding subdomains
   */
  async testAddSubdomains() {
    if (!this.testInstanceZuid) {
      Logger.warn('Saltando test de subdominios - no hay instancia de prueba');
      return;
    }

    await this.runTest('Agregar Subdominios', async () => {
      const subdomains = [
        `test-${Date.now()}`,
        `test-dev-${Date.now()}`,
      ];
      
      const result = await this.manager.addSubdomains(
        this.testInstanceZuid,
        subdomains,
        'dev'
      );
      
      return {
        success: result.successCount > 0,
        data: result,
      };
    });
  }

  /**
   * Test listing domains
   */
  async testListDomains() {
    if (!this.testInstanceZuid) {
      Logger.warn('Saltando test de listar dominios - no hay instancia de prueba');
      return;
    }

    await this.runTest('Listar Dominios', async () => {
      const domains = await this.manager.listDomains(this.testInstanceZuid);
      return {
        success: Array.isArray(domains),
        data: domains,
      };
    });
  }

  /**
   * Test file upload (if test files exist)
   */
  async testFileUpload() {
    if (!this.testInstanceZuid) {
      Logger.warn('Saltando test de subida de archivos - no hay instancia de prueba');
      return;
    }

    // Create a test file
    const testDir = './test-files';
    const testFile = path.join(testDir, 'test-image.txt');
    
    try {
      if (!fs.existsSync(testDir)) {
        fs.mkdirSync(testDir, { recursive: true });
      }
      
      fs.writeFileSync(testFile, 'Test file content for Zesty.io upload');
      
      await this.runTest('Subir Archivo de Prueba', async () => {
        const result = await this.manager.uploadFiles(
          this.testInstanceZuid,
          [testFile]
        );
        
        // Cleanup
        fs.unlinkSync(testFile);
        if (fs.existsSync(testDir)) {
          fs.rmdirSync(testDir);
        }
        
        return {
          success: result.successCount > 0,
          data: result,
        };
      });
    } catch (error) {
      Logger.error('Error en test de subida de archivos', error.message);
    }
  }

  /**
   * Test HTML upload
   */
  async testHtmlUpload() {
    if (!this.testInstanceZuid) {
      Logger.warn('Saltando test de subida HTML - no hay instancia de prueba');
      return;
    }

    // Create a test HTML file
    const testDir = './test-files';
    const testFile = path.join(testDir, 'test.html');
    
    try {
      if (!fs.existsSync(testDir)) {
        fs.mkdirSync(testDir, { recursive: true });
      }
      
      const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Page</title>
</head>
<body>
    <h1>Test Page from Zesty.io Manager</h1>
    <p>This is a test page uploaded via API.</p>
</body>
</html>
      `.trim();
      
      fs.writeFileSync(testFile, htmlContent);
      
      await this.runTest('Subir Archivo HTML de Prueba', async () => {
        const result = await this.manager.uploadHtmlFiles(
          this.testInstanceZuid,
          [testFile]
        );
        
        // Cleanup
        fs.unlinkSync(testFile);
        if (fs.existsSync(testDir)) {
          fs.rmdirSync(testDir);
        }
        
        return {
          success: result.successCount > 0,
          data: result,
        };
      });
    } catch (error) {
      Logger.error('Error en test de subida HTML', error.message);
    }
  }

  /**
   * Run all tests
   */
  async runAllTests() {
    Logger.header('INICIANDO SUITE DE PRUEBAS');
    
    await this.testAuth();
    await this.testListInstances();
    
    // Only run creation tests if explicitly enabled
    if (process.env.RUN_CREATE_TESTS === 'true') {
      await this.testCreateInstance();
      await this.testAddSubdomains();
      await this.testListDomains();
      await this.testFileUpload();
      await this.testHtmlUpload();
    } else {
      Logger.warn('Tests de creación deshabilitados');
      Logger.info('Para habilitar: RUN_CREATE_TESTS=true npm test');
    }
    
    this.printSummary();
  }

  /**
   * Print test summary
   */
  printSummary() {
    Logger.header('RESUMEN DE PRUEBAS');
    
    const passed = this.testResults.filter(r => r.passed).length;
    const failed = this.testResults.filter(r => !r.passed).length;
    const total = this.testResults.length;
    
    console.log(`Total: ${total}`);
    console.log(`Pasados: ${passed}`);
    console.log(`Fallidos: ${failed}`);
    
    if (failed > 0) {
      Logger.separator();
      Logger.error('Tests fallidos:');
      this.testResults
        .filter(r => !r.passed)
        .forEach(r => {
          console.log(`  - ${r.name}: ${r.error}`);
        });
    }
    
    Logger.separator();
    
    if (failed === 0) {
      Logger.success('¡Todos los tests pasaron!');
    } else {
      Logger.error(`${failed} test(s) fallaron`);
    }
  }
}

/**
 * Main test execution
 */
async function main() {
  const tester = new ZestyTester();
  await tester.runAllTests();
}

main().catch(error => {
  Logger.error('Error fatal en tests', error.message);
  process.exit(1);
});

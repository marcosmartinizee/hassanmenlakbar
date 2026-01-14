#!/usr/bin/env node

/**
 * Ejemplo Básico: Crear instancia y agregar subdominios
 */

import { ZestyInstanceManager } from '../src/index.js';
import { Logger } from '../src/utils/logger.js';

async function ejemploBasico() {
  Logger.header('EJEMPLO BÁSICO: Crear Instancia y Subdominios');
  
  const manager = new ZestyInstanceManager();
  
  // Verificar autenticación
  const authValid = await manager.verifyAuth();
  if (!authValid) {
    Logger.error('Autenticación fallida. Verifica tu token en .env');
    return;
  }
  
  Logger.separator();
  
  // Configuración
  const nombreInstancia = `Ejemplo Básico ${Date.now()}`;
  const subdominios = [
    `ejemplo-${Date.now()}`,
    `ejemplo-dev-${Date.now()}`,
  ];
  
  Logger.info(`Creando instancia: ${nombreInstancia}`);
  
  // Crear instancia
  const instance = await manager.createInstance(nombreInstancia);
  
  if (!instance.success) {
    Logger.error('No se pudo crear la instancia', instance.error);
    return;
  }
  
  const instanceZuid = instance.zuid;
  Logger.success(`Instancia creada: ${instanceZuid}`);
  
  Logger.separator();
  
  // Agregar subdominios
  Logger.info('Agregando subdominios...');
  const result = await manager.addSubdomains(instanceZuid, subdominios, 'dev');
  
  Logger.separator();
  Logger.success('¡Ejemplo completado!');
  Logger.info(`\nPuedes acceder a tu instancia en:`);
  result.results.forEach(r => {
    if (r.success) {
      console.log(`  https://${r.subdomain}`);
    }
  });
}

// Ejecutar
ejemploBasico().catch(error => {
  Logger.error('Error en ejemplo', error.message);
  process.exit(1);
});

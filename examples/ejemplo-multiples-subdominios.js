#!/usr/bin/env node

/**
 * Ejemplo: Crear múltiples subdominios para diferentes propósitos
 */

import { ZestyInstanceManager } from '../src/index.js';
import { DomainService } from '../src/services/domain.service.js';
import { Logger } from '../src/utils/logger.js';

async function ejemploMultiplesSubdominios() {
  Logger.header('EJEMPLO: Múltiples Subdominios');
  
  const manager = new ZestyInstanceManager();
  
  // Verificar autenticación
  const authValid = await manager.verifyAuth();
  if (!authValid) {
    Logger.error('Autenticación fallida. Verifica tu token en .env');
    return;
  }
  
  // IMPORTANTE: Cambia este ZUID por el de tu instancia
  const instanceZuid = process.env.INSTANCE_ZUID;
  
  if (!instanceZuid) {
    Logger.error('Por favor, configura INSTANCE_ZUID en tu archivo .env');
    return;
  }
  
  Logger.separator();
  Logger.info(`Usando instancia: ${instanceZuid}`);
  
  // Estrategia 1: Subdominios por ambiente
  Logger.separator();
  Logger.info('Estrategia 1: Subdominios por Ambiente');
  
  const timestamp = Date.now();
  const subdomainsPorAmbiente = [
    `app-dev-${timestamp}`,
    `app-staging-${timestamp}`,
    `app-qa-${timestamp}`,
    `app-prod-${timestamp}`,
  ];
  
  Logger.info(`Creando ${subdomainsPorAmbiente.length} subdominios...`);
  const result1 = await manager.addSubdomains(
    instanceZuid,
    subdomainsPorAmbiente,
    'dev'
  );
  
  Logger.info(`Exitosos: ${result1.successCount}, Fallidos: ${result1.failureCount}`);
  
  // Estrategia 2: Subdominios por funcionalidad
  Logger.separator();
  Logger.info('Estrategia 2: Subdominios por Funcionalidad');
  
  const subdomainsPorFuncion = [
    `blog-${timestamp}`,
    `docs-${timestamp}`,
    `api-${timestamp}`,
  ];
  
  Logger.info(`Creando ${subdomainsPorFuncion.length} subdominios...`);
  const result2 = await manager.addSubdomains(
    instanceZuid,
    subdomainsPorFuncion,
    'live'
  );
  
  Logger.info(`Exitosos: ${result2.successCount}, Fallidos: ${result2.failureCount}`);
  
  // Listar todos los dominios
  Logger.separator();
  Logger.info('Listando todos los dominios de la instancia...');
  
  const domains = await manager.listDomains(instanceZuid);
  
  Logger.separator();
  Logger.success('¡Ejemplo completado!');
  Logger.info(`\nTotal de subdominios creados: ${result1.successCount + result2.successCount}`);
  Logger.info(`Total de dominios en la instancia: ${domains.length}`);
}

// Ejecutar
ejemploMultiplesSubdominios().catch(error => {
  Logger.error('Error en ejemplo', error.message);
  process.exit(1);
});

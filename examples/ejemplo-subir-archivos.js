#!/usr/bin/env node

/**
 * Ejemplo: Subir archivos multimedia y HTML
 */

import { ZestyInstanceManager } from '../src/index.js';
import { Logger } from '../src/utils/logger.js';
import fs from 'fs';
import path from 'path';

async function ejemploSubirArchivos() {
  Logger.header('EJEMPLO: Subir Archivos Multimedia y HTML');
  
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
    Logger.info('O modifica este script para usar un ZUID específico');
    return;
  }
  
  Logger.separator();
  Logger.info(`Usando instancia: ${instanceZuid}`);
  
  // Crear archivos de ejemplo
  const exampleDir = './example-files';
  if (!fs.existsSync(exampleDir)) {
    fs.mkdirSync(exampleDir, { recursive: true });
  }
  
  // Crear imagen de ejemplo (archivo de texto simulando imagen)
  const imagePath = path.join(exampleDir, 'ejemplo-imagen.txt');
  fs.writeFileSync(imagePath, 'Este es un archivo de ejemplo que simula una imagen');
  
  // Crear HTML de ejemplo
  const htmlPath = path.join(exampleDir, 'ejemplo.html');
  const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Página de Ejemplo</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
        }
        p {
            color: #666;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>¡Bienvenido a Zesty.io!</h1>
        <p>Esta página fue subida automáticamente usando la API de Zesty.io.</p>
        <p>Fecha de creación: ${new Date().toLocaleString('es-ES')}</p>
    </div>
</body>
</html>
  `.trim();
  
  fs.writeFileSync(htmlPath, htmlContent);
  
  Logger.separator();
  Logger.info('Archivos de ejemplo creados');
  
  // Subir archivo multimedia
  Logger.separator();
  Logger.info('Subiendo archivo multimedia...');
  const mediaResult = await manager.uploadFiles(instanceZuid, [imagePath]);
  
  if (mediaResult.successCount > 0) {
    Logger.success('Archivo multimedia subido correctamente');
  }
  
  // Subir archivo HTML
  Logger.separator();
  Logger.info('Subiendo archivo HTML...');
  const htmlResult = await manager.uploadHtmlFiles(instanceZuid, [htmlPath]);
  
  if (htmlResult.successCount > 0) {
    Logger.success('Archivo HTML subido correctamente');
  }
  
  // Limpiar archivos de ejemplo
  fs.unlinkSync(imagePath);
  fs.unlinkSync(htmlPath);
  fs.rmdirSync(exampleDir);
  
  Logger.separator();
  Logger.success('¡Ejemplo completado!');
  Logger.info('Los archivos fueron subidos a tu instancia de Zesty.io');
}

// Ejecutar
ejemploSubirArchivos().catch(error => {
  Logger.error('Error en ejemplo', error.message);
  process.exit(1);
});

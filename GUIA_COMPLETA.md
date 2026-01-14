# Guía Completa de Zesty.io Instance Manager

## 📖 Tabla de Contenidos

1. [Introducción](#introducción)
2. [Investigación de la API de Zesty.io](#investigación-de-la-api-de-zestyio)
3. [Configuración Inicial](#configuración-inicial)
4. [Casos de Uso Detallados](#casos-de-uso-detallados)
5. [Gestión de Múltiples Subdominios](#gestión-de-múltiples-subdominios)
6. [Formatos de URL Aceptados](#formatos-de-url-aceptados)
7. [Ejemplos Avanzados](#ejemplos-avanzados)
8. [Mejores Prácticas](#mejores-prácticas)

---

## Introducción

Esta aplicación proporciona una interfaz completa para interactuar con la API de Zesty.io, permitiendo:

- ✅ Crear y gestionar instancias
- ✅ Configurar múltiples subdominios
- ✅ Subir archivos multimedia (fotos, documentos)
- ✅ Gestionar archivos HTML
- ✅ Automatizar flujos de trabajo completos

---

## Investigación de la API de Zesty.io

### 🔍 APIs Disponibles

Zesty.io proporciona tres APIs principales:

#### 1. **Auth API** (`https://auth.api.zesty.io`)
- **Propósito**: Autenticación de usuarios
- **Funciones**:
  - Login/Logout
  - Generación de tokens
  - Verificación de sesiones

#### 2. **Accounts API** (`https://accounts.api.zesty.io/v1`)
- **Propósito**: Gestión de cuentas, instancias y dominios
- **Funciones**:
  - Crear/listar/actualizar/eliminar instancias
  - Gestionar usuarios y permisos
  - Configurar dominios y subdominios
  - Administrar equipos

#### 3. **Instances API** (`https://{ZUID}.api.zesty.io/v1`)
- **Propósito**: Gestión de contenido dentro de una instancia
- **Funciones**:
  - Subir archivos multimedia
  - Crear/editar vistas HTML
  - Gestionar modelos de contenido
  - Publicar contenido

### 🔑 Autenticación

Zesty.io usa **Bearer Token Authentication**:

```
Authorization: Bearer {tu_token}
```

**Características de los Tokens:**
- Validez: 90 días desde la creación
- Permisos: Solo Admin u Owner pueden crear tokens
- Limitación: No soportan acciones de publicación
- Seguridad: Solo visible al momento de creación

### 📊 ZUIDs (Zesty Universal IDentifiers)

Cada recurso en Zesty.io tiene un ZUID único:

- **Formato**: `{tipo}-{hash1}-{hash2}`
- **Ejemplo**: `8-abc123-def456`
- **Tipos**:
  - `8-*` = Instancia
  - `10-*` = Modelo de contenido
  - `7-*` = Item de contenido
  - `11-*` = Vista/View

---

## Configuración Inicial

### Paso 1: Obtener Token de Autenticación

#### Método 1: Desde la Interfaz Web (Recomendado)

1. Ve a [https://accounts.zesty.io/login](https://accounts.zesty.io/login)
2. Inicia sesión con tu cuenta
3. Selecciona tu instancia
4. Ve a **Editor** → **External Editing**
5. Copia el token mostrado

#### Método 2: Mediante API (Programático)

```javascript
import { AuthService } from './src/services/auth.service.js';

const result = await AuthService.login(
  'tu_email@ejemplo.com',
  'tu_contraseña'
);

if (result.success) {
  console.log('Token:', result.token);
  // Guarda este token en tu archivo .env
}
```

### Paso 2: Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Token de autenticación (REQUERIDO)
ZESTY_AUTH_TOKEN=tu_token_aqui

# Email de tu cuenta (OPCIONAL)
ZESTY_EMAIL=tu_email@ejemplo.com

# ZUID de instancia existente (OPCIONAL)
INSTANCE_ZUID=8-xyz123-abc456

# Nombre para nueva instancia (OPCIONAL)
INSTANCE_NAME=Mi Proyecto Web
```

### Paso 3: Instalar Dependencias

```bash
npm install
```

### Paso 4: Verificar Configuración

```bash
npm start verify
```

---

## Casos de Uso Detallados

### Caso 1: Crear Nueva Instancia con Subdominios

```javascript
import { ZestyInstanceManager } from './src/index.js';

const manager = new ZestyInstanceManager();

// Configuración
const config = {
  instanceName: 'Mi Sitio Web Corporativo',
  subdomains: [
    'corporativo',
    'corporativo-dev',
    'corporativo-staging',
    'corporativo-produccion',
  ],
  branch: 'live',
};

// Ejecutar
const result = await manager.completeWorkflow(config);

if (result.success) {
  console.log('Instancia creada:', result.instanceZuid);
}
```

### Caso 2: Subir Múltiples Fotos a Instancia Existente

```javascript
import { ZestyInstanceManager } from './src/index.js';

const manager = new ZestyInstanceManager();

const instanceZuid = '8-abc123-def456';

const fotos = [
  './imagenes/logo.png',
  './imagenes/banner-principal.jpg',
  './imagenes/galeria/foto1.jpg',
  './imagenes/galeria/foto2.jpg',
  './imagenes/galeria/foto3.jpg',
];

const result = await manager.uploadFiles(instanceZuid, fotos);

console.log(`Subidas exitosas: ${result.successCount}`);
console.log(`Fallidas: ${result.failureCount}`);

// Ver URLs de archivos subidos
result.results.forEach(res => {
  if (res.success) {
    console.log(`${res.file} → ${res.fileUrl}`);
  }
});
```

### Caso 3: Subir Archivos HTML

```javascript
import { ZestyInstanceManager } from './src/index.js';

const manager = new ZestyInstanceManager();

const instanceZuid = '8-abc123-def456';

const paginasHtml = [
  './paginas/index.html',
  './paginas/sobre-nosotros.html',
  './paginas/servicios.html',
  './paginas/contacto.html',
];

const result = await manager.uploadHtmlFiles(instanceZuid, paginasHtml);

console.log(`Páginas subidas: ${result.successCount}`);
```

### Caso 4: Flujo Completo Automatizado

```javascript
import { ZestyInstanceManager } from './src/index.js';

const manager = new ZestyInstanceManager();

const config = {
  // Crear nueva instancia
  instanceName: 'Portfolio Personal',
  
  // Configurar subdominios
  subdomains: [
    'portfolio',
    'portfolio-dev',
  ],
  branch: 'live',
  
  // Subir archivos multimedia
  mediaFiles: [
    './assets/perfil.jpg',
    './assets/logo.png',
    './assets/proyectos/proyecto1.jpg',
    './assets/proyectos/proyecto2.jpg',
    './assets/cv.pdf',
  ],
  
  // Subir páginas HTML
  htmlFiles: [
    './html/index.html',
    './html/proyectos.html',
    './html/contacto.html',
  ],
};

// Ejecutar todo el flujo
const result = await manager.completeWorkflow(config);

if (result.success) {
  console.log('✓ Instancia creada y configurada');
  console.log('✓ Subdominios agregados');
  console.log('✓ Archivos subidos');
  console.log('✓ Páginas HTML creadas');
  console.log(`\nZUID de instancia: ${result.instanceZuid}`);
}
```

---

## Gestión de Múltiples Subdominios

### Estrategias para Múltiples Subdominios

#### 1. Por Ambiente

```javascript
const subdomainsPorAmbiente = [
  'miapp-dev',        // Desarrollo
  'miapp-staging',    // Pruebas
  'miapp-qa',         // Quality Assurance
  'miapp-produccion', // Producción
];

await manager.addSubdomains(instanceZuid, subdomainsPorAmbiente, 'live');
```

#### 2. Por Funcionalidad

```javascript
const subdomainsPorFuncion = [
  'blog',      // Blog corporativo
  'tienda',    // E-commerce
  'docs',      // Documentación
  'api',       // API documentation
  'admin',     // Panel administrativo
];

await manager.addSubdomains(instanceZuid, subdomainsPorFuncion, 'live');
```

#### 3. Por Cliente/Proyecto

```javascript
const subdomainsPorCliente = [
  'cliente-a',
  'cliente-b',
  'cliente-c',
  'demo',
  'sandbox',
];

await manager.addSubdomains(instanceZuid, subdomainsPorCliente, 'live');
```

#### 4. Generación Dinámica

```javascript
import { DomainService } from './src/services/domain.service.js';

// Generar subdominios automáticamente
const baseName = 'miproyecto';
const sugerencias = DomainService.generateSubdomainSuggestions(baseName, 10);

console.log('Subdominios sugeridos:', sugerencias);
// ['miproyecto.zesty.dev', 'miproyecto-app.zesty.dev', ...]

// Agregar todos
await manager.addSubdomains(instanceZuid, sugerencias, 'live');
```

### Gestión Avanzada de Dominios

#### Agregar Dominio Personalizado

```javascript
import { DomainService } from './src/services/domain.service.js';

const instanceZuid = '8-abc123-def456';

// Agregar dominio personalizado
const result = await DomainService.addDomain(instanceZuid, {
  domain: 'www.midominio.com',
  branch: 'live',
});

if (result.success) {
  console.log('Dominio agregado:', result.data);
  console.log('Configura estos registros DNS:');
  console.log('Tipo: A');
  console.log('Host: @');
  console.log('Valor: [IP proporcionada por Zesty.io]');
}
```

#### Listar Todos los Dominios

```javascript
import { DomainService } from './src/services/domain.service.js';

const domains = await DomainService.listDomains(instanceZuid);

domains.data.forEach(domain => {
  console.log(`${domain.domain} (${domain.branch})`);
});
```

#### Eliminar Dominio

```javascript
import { DomainService } from './src/services/domain.service.js';

const domainZuid = '12-xyz789-abc123';

await DomainService.deleteDomain(instanceZuid, domainZuid);
```

---

## Formatos de URL Aceptados

### 1. Subdominios Zesty.dev (Gratuitos)

**Formato**: `{nombre}.zesty.dev`

**Ejemplos válidos**:
```
miapp.zesty.dev
mi-aplicacion.zesty.dev
proyecto123.zesty.dev
test-dev.zesty.dev
```

**Reglas**:
- Solo letras minúsculas, números y guiones
- No puede empezar o terminar con guión
- Longitud: 3-63 caracteres
- Configuración automática (sin DNS)

**Uso**:
```javascript
await DomainService.addDomain(instanceZuid, {
  domain: 'miapp.zesty.dev',
  branch: 'live', // o 'dev'
});
```

### 2. Dominios Personalizados

**Formatos aceptados**:
```
ejemplo.com
www.ejemplo.com
subdomain.ejemplo.com
app.miempresa.com
```

**Requisitos**:
- Debes ser propietario del dominio
- Configurar registros DNS A
- No puede estar asignado a otra instancia

**Uso**:
```javascript
await DomainService.addDomain(instanceZuid, {
  domain: 'www.midominio.com',
  branch: 'live',
});
```

**Configuración DNS requerida**:
```
Tipo: A
Host: @ (o www)
Valor: [IP proporcionada por Zesty.io]
TTL: 3600
```

### 3. URLs de API

#### Accounts API
```
https://accounts.api.zesty.io/v1
```

#### Instance API
```
https://{ZUID}.api.zesty.io/v1
```
Ejemplo: `https://8-abc123-def456.api.zesty.io/v1`

#### Auth API
```
https://auth.api.zesty.io
```

### 4. URLs de Contenido Publicado

Una vez publicado, tu contenido estará disponible en:

```
https://{tu-subdominio}.zesty.dev
https://{tu-dominio-personalizado}.com
```

---

## Ejemplos Avanzados

### Ejemplo 1: Sistema Multi-Tenant

```javascript
import { ZestyInstanceManager } from './src/index.js';

class MultiTenantManager {
  constructor() {
    this.manager = new ZestyInstanceManager();
  }

  async crearTenant(nombreCliente) {
    const slug = nombreCliente.toLowerCase().replace(/\s+/g, '-');
    
    // Crear instancia
    const instance = await this.manager.createInstance(
      `Cliente: ${nombreCliente}`
    );
    
    if (!instance.success) {
      throw new Error('No se pudo crear instancia');
    }
    
    const instanceZuid = instance.zuid;
    
    // Agregar subdominios
    await this.manager.addSubdomains(instanceZuid, [
      `${slug}`,
      `${slug}-admin`,
    ], 'live');
    
    // Subir plantillas base
    await this.manager.uploadHtmlFiles(instanceZuid, [
      './templates/base/index.html',
      './templates/base/dashboard.html',
    ]);
    
    // Subir assets base
    await this.manager.uploadFiles(instanceZuid, [
      './assets/logo-default.png',
      './assets/styles.css',
    ]);
    
    return {
      instanceZuid,
      urls: [
        `https://${slug}.zesty.dev`,
        `https://${slug}-admin.zesty.dev`,
      ],
    };
  }
}

// Uso
const multiTenant = new MultiTenantManager();

const clientes = ['Empresa A', 'Empresa B', 'Empresa C'];

for (const cliente of clientes) {
  const tenant = await multiTenant.crearTenant(cliente);
  console.log(`Tenant creado para ${cliente}:`, tenant);
}
```

### Ejemplo 2: Migración de Contenido

```javascript
import { MediaService } from './src/services/media.service.js';
import { ContentService } from './src/services/content.service.js';
import fs from 'fs';
import path from 'path';

async function migrarContenido(origenDir, instanceZuid) {
  // Encontrar todos los archivos
  const archivos = fs.readdirSync(origenDir, { recursive: true });
  
  const imagenes = archivos.filter(f => /\.(jpg|png|gif|svg)$/i.test(f));
  const htmls = archivos.filter(f => /\.html$/i.test(f));
  const documentos = archivos.filter(f => /\.(pdf|doc|docx)$/i.test(f));
  
  console.log(`Encontrados: ${imagenes.length} imágenes, ${htmls.length} HTMLs, ${documentos.length} documentos`);
  
  // Subir imágenes
  const imagenesCompletas = imagenes.map(f => path.join(origenDir, f));
  const resultImagenes = await MediaService.uploadMultipleFiles(
    instanceZuid,
    imagenesCompletas
  );
  
  // Subir documentos
  const documentosCompletos = documentos.map(f => path.join(origenDir, f));
  const resultDocs = await MediaService.uploadMultipleFiles(
    instanceZuid,
    documentosCompletos
  );
  
  // Subir HTMLs
  const htmlsCompletos = htmls.map(f => path.join(origenDir, f));
  const resultHtmls = await ContentService.uploadMultipleHtmlFiles(
    instanceZuid,
    htmlsCompletos
  );
  
  return {
    imagenes: resultImagenes.successCount,
    documentos: resultDocs.successCount,
    htmls: resultHtmls.successCount,
  };
}

// Uso
const stats = await migrarContenido('./sitio-antiguo', '8-abc123-def456');
console.log('Migración completada:', stats);
```

### Ejemplo 3: Backup Automatizado

```javascript
import { InstanceService } from './src/services/instance.service.js';
import { MediaService } from './src/services/media.service.js';
import { ContentService } from './src/services/content.service.js';
import fs from 'fs';

async function backupInstancia(instanceZuid, backupDir) {
  // Crear directorio de backup
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }
  
  // Obtener información de instancia
  const instance = await InstanceService.getInstance(instanceZuid);
  fs.writeFileSync(
    path.join(backupDir, 'instance.json'),
    JSON.stringify(instance.data, null, 2)
  );
  
  // Obtener lista de media
  const media = await MediaService.listMedia(instanceZuid);
  fs.writeFileSync(
    path.join(backupDir, 'media.json'),
    JSON.stringify(media.data, null, 2)
  );
  
  // Obtener lista de vistas
  const views = await ContentService.listViews(instanceZuid);
  fs.writeFileSync(
    path.join(backupDir, 'views.json'),
    JSON.stringify(views.data, null, 2)
  );
  
  console.log(`Backup completado en: ${backupDir}`);
}

// Uso
await backupInstancia('8-abc123-def456', './backups/2026-01-14');
```

---

## Mejores Prácticas

### 1. Seguridad

```javascript
// ✅ CORRECTO: Usar variables de entorno
const token = process.env.ZESTY_AUTH_TOKEN;

// ❌ INCORRECTO: Hardcodear tokens
const token = 'abc123def456...'; // ¡NUNCA HAGAS ESTO!
```

### 2. Manejo de Errores

```javascript
// ✅ CORRECTO: Siempre verificar resultados
const result = await manager.createInstance('Mi Instancia');

if (result.success) {
  console.log('Éxito:', result.zuid);
} else {
  console.error('Error:', result.error);
  // Implementar lógica de reintento o notificación
}

// ❌ INCORRECTO: Asumir que siempre funciona
const result = await manager.createInstance('Mi Instancia');
const zuid = result.zuid; // Puede ser undefined si falló
```

### 3. Organización de Archivos

```
proyecto/
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   └── banner.jpg
│   ├── documents/
│   │   └── manual.pdf
│   └── videos/
│       └── intro.mp4
├── pages/
│   ├── index.html
│   ├── about.html
│   └── contact.html
└── scripts/
    └── deploy.js
```

### 4. Nombrado de Subdominios

```javascript
// ✅ CORRECTO: Nombres descriptivos y consistentes
const subdomains = [
  'miapp-dev',
  'miapp-staging',
  'miapp-prod',
];

// ❌ INCORRECTO: Nombres confusos
const subdomains = [
  'test123',
  'temp',
  'asdf',
];
```

### 5. Logging y Monitoreo

```javascript
import { Logger } from './src/utils/logger.js';

async function deployConMonitoreo(config) {
  Logger.header('Iniciando Deploy');
  
  try {
    const startTime = Date.now();
    
    const result = await manager.completeWorkflow(config);
    
    const duration = Date.now() - startTime;
    
    if (result.success) {
      Logger.success(`Deploy completado en ${duration}ms`);
    } else {
      Logger.error('Deploy fallido', result.error);
    }
    
    return result;
  } catch (error) {
    Logger.error('Error inesperado', error);
    throw error;
  }
}
```

### 6. Validación de Datos

```javascript
function validarConfiguracion(config) {
  if (!config.instanceZuid && !config.instanceName) {
    throw new Error('Se requiere instanceZuid o instanceName');
  }
  
  if (config.subdomains) {
    config.subdomains.forEach(subdomain => {
      if (!/^[a-z0-9-]+$/.test(subdomain)) {
        throw new Error(`Subdominio inválido: ${subdomain}`);
      }
    });
  }
  
  if (config.mediaFiles) {
    config.mediaFiles.forEach(file => {
      if (!fs.existsSync(file)) {
        throw new Error(`Archivo no encontrado: ${file}`);
      }
    });
  }
  
  return true;
}
```

---

## 🎯 Conclusión

Esta aplicación proporciona todas las herramientas necesarias para:

1. ✅ Gestionar instancias de Zesty.io programáticamente
2. ✅ Configurar múltiples subdominios de forma eficiente
3. ✅ Subir archivos multimedia y HTML
4. ✅ Automatizar flujos de trabajo completos
5. ✅ Implementar soluciones multi-tenant
6. ✅ Realizar migraciones y backups

**Recursos adicionales**:
- [Documentación oficial de Zesty.io](https://docs.zesty.io/)
- [API Reference](https://instances-api.zesty.org/)
- [Comunidad de Zesty.io](https://chat.zesty.io/)

---

**¿Preguntas?** Consulta el README.md principal o la documentación oficial de Zesty.io.

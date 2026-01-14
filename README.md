# Zesty.io Instance Manager

Aplicación completa para gestionar instancias de Zesty.io, subir fotos y archivos HTML, y administrar múltiples subdominios.

## 🚀 Características

- ✅ **Autenticación** con Zesty.io API
- ✅ **Gestión de Instancias**: Crear, listar, actualizar y eliminar instancias
- ✅ **Gestión de Dominios**: Agregar múltiples subdominios (.zesty.dev) y dominios personalizados
- ✅ **Subida de Archivos**: Subir imágenes, documentos y otros archivos multimedia
- ✅ **Gestión de HTML**: Subir y gestionar archivos HTML (views)
- ✅ **Flujo Completo**: Automatización de todo el proceso en un solo comando
- ✅ **Suite de Pruebas**: Tests automatizados para verificar funcionalidad

## 📋 Requisitos Previos

- Node.js 18+ (recomendado Node.js 22)
- Cuenta en Zesty.io
- Token de autenticación de Zesty.io

## 🔧 Instalación

1. **Clonar o descargar el proyecto**

```bash
cd zesty-instance-manager
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Configurar variables de entorno**

Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita el archivo `.env` y agrega tu información:

```env
# Token de autenticación de Zesty.io
ZESTY_AUTH_TOKEN=tu_token_aqui

# Tu email de Zesty.io
ZESTY_EMAIL=tu_email@ejemplo.com

# (Opcional) ZUID de instancia existente
INSTANCE_ZUID=8-xyz123-abc456

# (Opcional) Nombre para nueva instancia
INSTANCE_NAME=Mi Nueva Instancia
```

### 🔑 Cómo Obtener tu Token de Autenticación

Hay varias formas de obtener tu token:

#### Opción 1: Desde el Editor de Zesty.io (Recomendado)
1. Inicia sesión en [https://accounts.zesty.io/login](https://accounts.zesty.io/login)
2. Ve a tu instancia
3. Abre el "Editor" en el manager
4. Haz clic en "External Editing"
5. Copia el token que se muestra

#### Opción 2: Mediante Login Programático
```javascript
// Usa el AuthService incluido
import { AuthService } from './src/services/auth.service.js';

const result = await AuthService.login('tu_email@ejemplo.com', 'tu_contraseña');
console.log('Token:', result.token);
```

## 📖 Uso

### Comandos Disponibles

#### 1. Ejecutar Flujo Completo

```bash
npm start
```

Este comando ejecuta el flujo completo configurado en `src/index.js`:
- Verifica autenticación
- Crea instancia (si se especifica)
- Agrega subdominios
- Sube archivos multimedia
- Sube archivos HTML

#### 2. Listar Instancias

```bash
npm start list
```

#### 3. Crear Nueva Instancia

```bash
npm start create "Nombre de Mi Instancia"
```

#### 4. Listar Dominios de una Instancia

```bash
npm start domains 8-xyz123-abc456
```

#### 5. Verificar Autenticación

```bash
npm start verify
```

#### 6. Ejecutar Tests

```bash
npm test
```

Para ejecutar tests que crean recursos:

```bash
RUN_CREATE_TESTS=true npm test
```

### 🎯 Configuración del Flujo de Trabajo

Edita el archivo `src/index.js` para personalizar el flujo:

```javascript
const config = {
  // Opción 1: Usar instancia existente
  instanceZuid: '8-xyz123-abc456',
  
  // Opción 2: Crear nueva instancia
  instanceName: 'Mi Nueva Instancia',
  
  // Subdominios a crear
  subdomains: [
    'miapp',
    'miapp-dev',
    'miapp-staging',
    'miapp-produccion',
  ],
  
  // Branch para subdominios ('live' o 'dev')
  branch: 'live',
  
  // Archivos multimedia a subir
  mediaFiles: [
    './images/logo.png',
    './images/banner.jpg',
    './documents/manual.pdf',
  ],
  
  // Archivos HTML a subir
  htmlFiles: [
    './pages/index.html',
    './pages/about.html',
    './pages/contact.html',
  ],
};
```

## 🌐 Endpoints de API Soportados

### Accounts API (https://accounts.api.zesty.io/v1)

- **Autenticación**
  - `POST /login` - Login de usuario
  - `POST /logout` - Logout
  - `POST /verify` - Verificar token

- **Instancias**
  - `POST /instances` - Crear instancia
  - `GET /instances` - Listar instancias
  - `GET /instances/{ZUID}` - Obtener instancia
  - `PUT /instances/{ZUID}` - Actualizar instancia
  - `DELETE /instances/{ZUID}` - Eliminar instancia

- **Dominios**
  - `POST /instances/{ZUID}/domains` - Agregar dominio
  - `GET /instances/{ZUID}/domains` - Listar dominios
  - `GET /instances/{ZUID}/domains/{domainZUID}` - Obtener dominio
  - `PUT /instances/{ZUID}/domains/{domainZUID}` - Actualizar dominio
  - `DELETE /instances/{ZUID}/domains/{domainZUID}` - Eliminar dominio

### Instances API (https://{ZUID}.api.zesty.io/v1)

- **Media**
  - `POST /media` - Subir archivo
  - `GET /media` - Listar archivos
  - `GET /media/{id}` - Obtener archivo
  - `DELETE /media/{id}` - Eliminar archivo
  - `GET /media/bins` - Listar carpetas
  - `POST /media/bins` - Crear carpeta

- **Views (HTML)**
  - `POST /web/views` - Crear vista HTML
  - `GET /web/views` - Listar vistas
  - `GET /web/views/{ZUID}` - Obtener vista
  - `PUT /web/views/{ZUID}` - Actualizar vista
  - `DELETE /web/views/{ZUID}` - Eliminar vista
  - `POST /web/views/{ZUID}/publishings` - Publicar vista

## 📁 Estructura del Proyecto

```
zesty-instance-manager/
├── src/
│   ├── config/
│   │   └── api.js              # Configuración de API
│   ├── services/
│   │   ├── auth.service.js     # Servicio de autenticación
│   │   ├── instance.service.js # Servicio de instancias
│   │   ├── domain.service.js   # Servicio de dominios
│   │   ├── media.service.js    # Servicio de archivos multimedia
│   │   └── content.service.js  # Servicio de contenido HTML
│   ├── utils/
│   │   └── logger.js           # Utilidad de logging
│   ├── index.js                # Aplicación principal
│   └── test.js                 # Suite de pruebas
├── .env.example                # Ejemplo de variables de entorno
├── package.json                # Dependencias y scripts
└── README.md                   # Este archivo
```

## 🔍 Ejemplos de Uso Programático

### Ejemplo 1: Crear Instancia y Agregar Subdominios

```javascript
import { ZestyInstanceManager } from './src/index.js';

const manager = new ZestyInstanceManager();

// Crear instancia
const instance = await manager.createInstance('Mi Sitio Web');
const instanceZuid = instance.zuid;

// Agregar múltiples subdominios
await manager.addSubdomains(instanceZuid, [
  'misitio',
  'misitio-dev',
  'misitio-staging',
], 'live');
```

### Ejemplo 2: Subir Archivos

```javascript
import { ZestyInstanceManager } from './src/index.js';

const manager = new ZestyInstanceManager();
const instanceZuid = '8-xyz123-abc456';

// Subir imágenes
await manager.uploadFiles(instanceZuid, [
  './images/logo.png',
  './images/hero.jpg',
  './images/gallery/photo1.jpg',
]);

// Subir archivos HTML
await manager.uploadHtmlFiles(instanceZuid, [
  './pages/index.html',
  './pages/about.html',
]);
```

### Ejemplo 3: Gestión de Dominios

```javascript
import { DomainService } from './src/services/domain.service.js';

const instanceZuid = '8-xyz123-abc456';

// Listar dominios existentes
const domains = await DomainService.listDomains(instanceZuid);

// Agregar dominio personalizado
await DomainService.addDomain(instanceZuid, {
  domain: 'www.midominio.com',
  branch: 'live',
});

// Agregar subdominio .zesty.dev
await DomainService.addDomain(instanceZuid, {
  domain: 'miapp.zesty.dev',
  branch: 'dev',
});
```

## 🎨 Tipos de Archivos Soportados

### Archivos Multimedia (Media API)
- Imágenes: JPG, PNG, GIF, SVG, WEBP
- Documentos: PDF, DOC, DOCX
- Videos: MP4, MOV, AVI
- Otros: ZIP, CSV, JSON, etc.

### Archivos HTML (Views API)
- HTML estándar
- Templates con Parsley (motor de plantillas de Zesty.io)
- CSS y JavaScript embebido

## 🔐 Seguridad

- **Nunca** compartas tu token de autenticación
- **Nunca** subas el archivo `.env` a repositorios públicos
- Los tokens expiran después de 90 días
- Solo usuarios con rol Admin u Owner pueden crear tokens
- Los tokens **no** soportan acciones de publicación

## 🌍 URLs y Formatos Soportados

### Subdominios Zesty.dev
- Formato: `{nombre}.zesty.dev`
- Ejemplo: `miapp.zesty.dev`
- Ramas: `live` o `dev`

### Dominios Personalizados
- Formato: Cualquier dominio válido que poseas
- Ejemplo: `www.midominio.com`
- Requiere configuración DNS (registros A)
- No puede estar asignado a otra instancia

### URLs de API
- Accounts API: `https://accounts.api.zesty.io/v1`
- Instance API: `https://{ZUID}.api.zesty.io/v1`
- Auth API: `https://auth.api.zesty.io`

## 🐛 Solución de Problemas

### Error: "Authentication token is required"
- Verifica que `ZESTY_AUTH_TOKEN` esté configurado en `.env`
- Verifica que el token sea válido con `npm start verify`

### Error: "File not found"
- Verifica que las rutas de archivos sean correctas
- Usa rutas absolutas o relativas al directorio del proyecto

### Error: "Domain already exists"
- El dominio ya está asignado a otra instancia
- Elimínalo de la instancia anterior primero

### Error: "Insufficient permissions"
- Tu usuario necesita rol Admin u Owner
- Verifica los permisos en la consola de Zesty.io

## 📚 Recursos Adicionales

- [Documentación Oficial de Zesty.io](https://docs.zesty.io/)
- [Instances API Reference](https://instances-api.zesty.org/)
- [Accounts API Reference](https://accounts-api.zesty.org/)
- [Auth API Documentation](https://docs.zesty.io/docs/auth-api)
- [Node.js SDK](https://github.com/zesty-io/zestyio-node-api-wrapper)

## 📝 Notas Importantes

1. **Límites de API**: Zesty.io puede tener límites de tasa. Implementa reintentos si es necesario.

2. **Subdominios**: Los subdominios `.zesty.dev` son gratuitos y se configuran automáticamente.

3. **Dominios Personalizados**: Requieren configuración DNS manual en tu proveedor de dominios.

4. **Publicación**: Los tokens de API no pueden publicar contenido. Usa la interfaz web para publicar.

5. **ZUIDs**: Todos los recursos en Zesty.io tienen un ZUID único (Zesty Universal IDentifier).

## 🤝 Contribuciones

Este proyecto es de código abierto. Siéntete libre de:
- Reportar bugs
- Sugerir nuevas características
- Enviar pull requests
- Mejorar la documentación

## 📄 Licencia

MIT License - Libre para uso personal y comercial.

## ✨ Autor

Creado para facilitar la gestión de instancias de Zesty.io mediante API.

---

**¿Necesitas ayuda?** Consulta la [documentación oficial de Zesty.io](https://docs.zesty.io/) o abre un issue en el repositorio.

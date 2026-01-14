# Formatos de URL y Endpoints de API - Zesty.io

## 📋 Tabla de Contenidos

1. [URLs de API](#urls-de-api)
2. [Formatos de Dominio Aceptados](#formatos-de-dominio-aceptados)
3. [Endpoints Completos](#endpoints-completos)
4. [Ejemplos de Uso](#ejemplos-de-uso)

---

## URLs de API

### 1. Auth API
**Base URL:** `https://auth.api.zesty.io`

**Propósito:** Autenticación de usuarios y gestión de sesiones

**Endpoints:**
- `POST /login` - Iniciar sesión
- `POST /logout` - Cerrar sesión

### 2. Accounts API
**Base URL:** `https://accounts.api.zesty.io/v1`

**Propósito:** Gestión de cuentas, instancias, usuarios y dominios

**Documentación:** https://accounts-api.zesty.org/

### 3. Instances API
**Base URL:** `https://{ZUID}.api.zesty.io/v1`

**Propósito:** Gestión de contenido dentro de una instancia específica

**Documentación:** https://instances-api.zesty.org/

**Nota:** Reemplaza `{ZUID}` con el ZUID de tu instancia (ej: `8-abc123-def456`)

---

## Formatos de Dominio Aceptados

### 1. Subdominios Zesty.dev (Gratuitos)

#### Formato
```
{nombre}.zesty.dev
```

#### Reglas
- ✅ Solo letras minúsculas (a-z)
- ✅ Números (0-9)
- ✅ Guiones (-) en medio
- ❌ No puede empezar con guión
- ❌ No puede terminar con guión
- ❌ No puede contener espacios
- ❌ No puede contener caracteres especiales
- 📏 Longitud: 3-63 caracteres

#### Ejemplos Válidos
```
miapp.zesty.dev
mi-aplicacion.zesty.dev
proyecto123.zesty.dev
test-dev-2026.zesty.dev
blog-corporativo.zesty.dev
```

#### Ejemplos Inválidos
```
-miapp.zesty.dev          ❌ Empieza con guión
miapp-.zesty.dev          ❌ Termina con guión
mi app.zesty.dev          ❌ Contiene espacio
mi_app.zesty.dev          ❌ Contiene guión bajo
MiApp.zesty.dev           ❌ Contiene mayúsculas
```

#### Configuración
- ✅ Automática (sin configuración DNS)
- ✅ SSL/HTTPS incluido
- ✅ Disponible inmediatamente

### 2. Dominios Personalizados

#### Formatos Aceptados
```
ejemplo.com
www.ejemplo.com
subdomain.ejemplo.com
app.miempresa.com
blog.misitio.org
```

#### Requisitos
- ✅ Debes ser propietario del dominio
- ✅ Configurar registros DNS A
- ✅ El dominio no puede estar asignado a otra instancia
- ✅ Debe ser un dominio válido registrado

#### Configuración DNS Requerida

**Para dominio raíz (ejemplo.com):**
```
Tipo: A
Host: @
Valor: [IP proporcionada por Zesty.io]
TTL: 3600
```

**Para subdominio (www.ejemplo.com):**
```
Tipo: A
Host: www
Valor: [IP proporcionada por Zesty.io]
TTL: 3600
```

**O usando CNAME:**
```
Tipo: CNAME
Host: www
Valor: [hostname proporcionado por Zesty.io]
TTL: 3600
```

#### Tiempo de Propagación
- ⏱️ 5 minutos - 48 horas (típicamente 1-2 horas)
- 🔍 Verificar con: `dig ejemplo.com` o `nslookup ejemplo.com`

---

## Endpoints Completos

### 🔐 Autenticación (Auth API)

#### Login
```http
POST https://auth.api.zesty.io/login
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "tu_contraseña"
}
```

**Respuesta:**
```json
{
  "meta": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "Bearer"
  },
  "data": {
    "ZUID": "5-xyz123-abc456",
    "email": "usuario@ejemplo.com",
    "firstName": "Nombre",
    "lastName": "Apellido"
  }
}
```

#### Logout
```http
POST https://auth.api.zesty.io/logout
Authorization: Bearer {token}
```

---

### 🏢 Instancias (Accounts API)

#### Crear Instancia
```http
POST https://accounts.api.zesty.io/v1/instances
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Mi Nueva Instancia"
}
```

**Respuesta:**
```json
{
  "ZUID": "8-abc123-def456",
  "name": "Mi Nueva Instancia",
  "createdAt": "2026-01-14T10:00:00Z"
}
```

#### Listar Instancias
```http
GET https://accounts.api.zesty.io/v1/instances
Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "data": [
    {
      "ZUID": "8-abc123-def456",
      "name": "Instancia 1",
      "createdAt": "2026-01-14T10:00:00Z"
    },
    {
      "ZUID": "8-xyz789-ghi012",
      "name": "Instancia 2",
      "createdAt": "2026-01-13T15:30:00Z"
    }
  ]
}
```

#### Obtener Instancia
```http
GET https://accounts.api.zesty.io/v1/instances/{ZUID}
Authorization: Bearer {token}
```

#### Actualizar Instancia
```http
PUT https://accounts.api.zesty.io/v1/instances/{ZUID}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Nuevo Nombre"
}
```

#### Eliminar Instancia
```http
DELETE https://accounts.api.zesty.io/v1/instances/{ZUID}
Authorization: Bearer {token}
```

---

### 🌐 Dominios (Accounts API)

#### Agregar Dominio
```http
POST https://accounts.api.zesty.io/v1/instances/{ZUID}/domains
Authorization: Bearer {token}
Content-Type: application/json

{
  "domain": "miapp.zesty.dev",
  "branch": "live"
}
```

**Parámetros:**
- `domain` (string, requerido): Nombre del dominio
- `branch` (string, requerido): `"live"` o `"dev"`

**Respuesta:**
```json
{
  "ZUID": "12-domain123-abc456",
  "domain": "miapp.zesty.dev",
  "branch": "live",
  "createdAt": "2026-01-14T10:00:00Z"
}
```

#### Listar Dominios
```http
GET https://accounts.api.zesty.io/v1/instances/{ZUID}/domains
Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "data": [
    {
      "ZUID": "12-domain123-abc456",
      "domain": "miapp.zesty.dev",
      "branch": "live"
    },
    {
      "ZUID": "12-domain789-def012",
      "domain": "www.midominio.com",
      "branch": "live"
    }
  ]
}
```

#### Obtener Dominio
```http
GET https://accounts.api.zesty.io/v1/instances/{ZUID}/domains/{domainZUID}
Authorization: Bearer {token}
```

#### Actualizar Dominio
```http
PUT https://accounts.api.zesty.io/v1/instances/{ZUID}/domains/{domainZUID}
Authorization: Bearer {token}
Content-Type: application/json

{
  "branch": "dev"
}
```

#### Eliminar Dominio
```http
DELETE https://accounts.api.zesty.io/v1/instances/{ZUID}/domains/{domainZUID}
Authorization: Bearer {token}
```

---

### 📤 Media (Instances API)

#### Subir Archivo
```http
POST https://{ZUID}.api.zesty.io/v1/media
Authorization: Bearer {token}
Content-Type: multipart/form-data

file: [archivo binario]
title: "Mi Imagen"
bin_id: "3-bin123-abc456" (opcional)
group_id: "4-group123-abc456" (opcional)
```

**Respuesta:**
```json
{
  "ZUID": "3-media123-abc456",
  "url": "https://kfg6bckb.media.zestyio.com/imagen.jpg",
  "title": "Mi Imagen",
  "filename": "imagen.jpg",
  "type": "image/jpeg"
}
```

#### Listar Media
```http
GET https://{ZUID}.api.zesty.io/v1/media
Authorization: Bearer {token}
```

#### Obtener Media
```http
GET https://{ZUID}.api.zesty.io/v1/media/{mediaId}
Authorization: Bearer {token}
```

#### Actualizar Media
```http
PUT https://{ZUID}.api.zesty.io/v1/media/{mediaId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Nuevo Título"
}
```

#### Eliminar Media
```http
DELETE https://{ZUID}.api.zesty.io/v1/media/{mediaId}
Authorization: Bearer {token}
```

#### Listar Bins (Carpetas)
```http
GET https://{ZUID}.api.zesty.io/v1/media/bins
Authorization: Bearer {token}
```

#### Crear Bin
```http
POST https://{ZUID}.api.zesty.io/v1/media/bins
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Mi Carpeta"
}
```

---

### 🌐 Views/HTML (Instances API)

#### Crear Vista HTML
```http
POST https://{ZUID}.api.zesty.io/v1/web/views
Authorization: Bearer {token}
Content-Type: application/json

{
  "code": "<!DOCTYPE html><html>...</html>",
  "fileName": "index.html",
  "path": "/",
  "type": "html"
}
```

**Respuesta:**
```json
{
  "ZUID": "11-view123-abc456",
  "fileName": "index.html",
  "path": "/",
  "type": "html",
  "createdAt": "2026-01-14T10:00:00Z"
}
```

#### Listar Vistas
```http
GET https://{ZUID}.api.zesty.io/v1/web/views
Authorization: Bearer {token}
```

#### Obtener Vista
```http
GET https://{ZUID}.api.zesty.io/v1/web/views/{viewZUID}
Authorization: Bearer {token}
```

#### Actualizar Vista
```http
PUT https://{ZUID}.api.zesty.io/v1/web/views/{viewZUID}
Authorization: Bearer {token}
Content-Type: application/json

{
  "code": "<!DOCTYPE html><html>...</html>"
}
```

#### Eliminar Vista
```http
DELETE https://{ZUID}.api.zesty.io/v1/web/views/{viewZUID}
Authorization: Bearer {token}
```

#### Publicar Vista
```http
POST https://{ZUID}.api.zesty.io/v1/web/views/{viewZUID}/publishings
Authorization: Bearer {token}
```

**Nota:** La publicación puede requerir permisos especiales y no está disponible con todos los tipos de tokens.

---

## Ejemplos de Uso

### Ejemplo 1: Crear Instancia y Agregar Subdominio

```bash
# 1. Login
curl -X POST https://auth.api.zesty.io/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "contraseña"
  }'

# Respuesta: { "meta": { "token": "abc123..." } }

# 2. Crear instancia
curl -X POST https://accounts.api.zesty.io/v1/instances \
  -H "Authorization: Bearer abc123..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mi Sitio Web"
  }'

# Respuesta: { "ZUID": "8-xyz123-abc456", ... }

# 3. Agregar subdominio
curl -X POST https://accounts.api.zesty.io/v1/instances/8-xyz123-abc456/domains \
  -H "Authorization: Bearer abc123..." \
  -H "Content-Type: application/json" \
  -d '{
    "domain": "misitio.zesty.dev",
    "branch": "live"
  }'
```

### Ejemplo 2: Subir Imagen

```bash
curl -X POST https://8-xyz123-abc456.api.zesty.io/v1/media \
  -H "Authorization: Bearer abc123..." \
  -F "file=@/ruta/a/imagen.jpg" \
  -F "title=Mi Imagen"
```

### Ejemplo 3: Crear Vista HTML

```bash
curl -X POST https://8-xyz123-abc456.api.zesty.io/v1/web/views \
  -H "Authorization: Bearer abc123..." \
  -H "Content-Type: application/json" \
  -d '{
    "code": "<!DOCTYPE html><html><head><title>Hola</title></head><body><h1>Hola Mundo</h1></body></html>",
    "fileName": "index.html",
    "path": "/",
    "type": "html"
  }'
```

---

## 🔒 Autenticación

Todos los endpoints (excepto `/login`) requieren autenticación mediante Bearer Token:

```http
Authorization: Bearer {tu_token}
```

### Obtener Token

**Opción 1: Interfaz Web**
1. https://accounts.zesty.io/login
2. Selecciona instancia
3. Editor → External Editing
4. Copia token

**Opción 2: API**
```javascript
const response = await fetch('https://auth.api.zesty.io/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'tu@email.com',
    password: 'tu_contraseña'
  })
});

const data = await response.json();
const token = data.meta.token;
```

---

## 📊 Códigos de Estado HTTP

| Código | Significado | Descripción |
|--------|-------------|-------------|
| 200 | OK | Solicitud exitosa |
| 201 | Created | Recurso creado exitosamente |
| 204 | No Content | Eliminación exitosa |
| 400 | Bad Request | Datos inválidos |
| 401 | Unauthorized | Token inválido o expirado |
| 403 | Forbidden | Sin permisos |
| 404 | Not Found | Recurso no encontrado |
| 409 | Conflict | Conflicto (ej: dominio ya existe) |
| 500 | Internal Server Error | Error del servidor |

---

## 🔗 Recursos Adicionales

- **Documentación Oficial:** https://docs.zesty.io/
- **Instances API Reference:** https://instances-api.zesty.org/
- **Accounts API Reference:** https://accounts-api.zesty.org/
- **Auth API Docs:** https://docs.zesty.io/docs/auth-api
- **Node.js SDK:** https://github.com/zesty-io/zestyio-node-api-wrapper

---

## 💡 Notas Importantes

1. **Límites de Tasa:** Zesty.io puede implementar límites de tasa. Implementa reintentos con backoff exponencial.

2. **Tokens:** 
   - Validez: 90 días
   - Solo Admin/Owner pueden crear
   - No soportan publicación

3. **Subdominios:**
   - `.zesty.dev` son gratuitos
   - Configuración automática
   - SSL incluido

4. **Dominios Personalizados:**
   - Requieren configuración DNS
   - Tiempo de propagación: 1-48 horas
   - No pueden estar duplicados

5. **ZUIDs:**
   - Únicos por recurso
   - Formato: `{tipo}-{hash1}-{hash2}`
   - Inmutables

---

**Última actualización:** 14 de enero de 2026

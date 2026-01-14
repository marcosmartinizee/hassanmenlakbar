# Ejemplos de Uso

Esta carpeta contiene ejemplos prácticos de cómo usar el Zesty.io Instance Manager.

## 📁 Ejemplos Disponibles

### 1. `ejemplo-basico.js`
Ejemplo básico que muestra cómo:
- Verificar autenticación
- Crear una nueva instancia
- Agregar subdominios

**Uso:**
```bash
node examples/ejemplo-basico.js
```

### 2. `ejemplo-subir-archivos.js`
Ejemplo que muestra cómo:
- Subir archivos multimedia
- Subir archivos HTML
- Trabajar con una instancia existente

**Requisitos:**
- Configurar `INSTANCE_ZUID` en `.env`

**Uso:**
```bash
node examples/ejemplo-subir-archivos.js
```

### 3. `ejemplo-multiples-subdominios.js`
Ejemplo que muestra cómo:
- Crear múltiples subdominios con diferentes estrategias
- Organizar subdominios por ambiente (dev, staging, prod)
- Organizar subdominios por funcionalidad (blog, docs, api)
- Listar todos los dominios de una instancia

**Requisitos:**
- Configurar `INSTANCE_ZUID` en `.env`

**Uso:**
```bash
node examples/ejemplo-multiples-subdominios.js
```

## ⚙️ Configuración

Antes de ejecutar los ejemplos, asegúrate de:

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
Crea un archivo `.env` en la raíz del proyecto:
```env
ZESTY_AUTH_TOKEN=tu_token_aqui
INSTANCE_ZUID=8-xyz123-abc456  # Para ejemplos que usan instancia existente
```

3. **Obtener tu token:**
- Ve a [https://accounts.zesty.io/login](https://accounts.zesty.io/login)
- Inicia sesión
- Ve a tu instancia → Editor → External Editing
- Copia el token

## 🎯 Modificar los Ejemplos

Todos los ejemplos están diseñados para ser modificados fácilmente:

```javascript
// Cambiar nombres de subdominios
const subdominios = [
  'tu-subdominio-1',
  'tu-subdominio-2',
];

// Cambiar archivos a subir
const archivos = [
  './tus-archivos/imagen.jpg',
  './tus-archivos/documento.pdf',
];

// Cambiar ZUID de instancia
const instanceZuid = 'tu-instance-zuid';
```

## 📚 Más Información

Para más detalles, consulta:
- [README.md](../README.md) - Documentación principal
- [GUIA_COMPLETA.md](../GUIA_COMPLETA.md) - Guía completa con casos de uso avanzados
- [Documentación de Zesty.io](https://docs.zesty.io/)

## 🐛 Solución de Problemas

### Error: "Authentication token is required"
- Verifica que `ZESTY_AUTH_TOKEN` esté configurado en `.env`
- Ejecuta `npm start verify` para verificar tu token

### Error: "Instance not found"
- Verifica que `INSTANCE_ZUID` sea correcto
- Ejecuta `npm start list` para ver tus instancias disponibles

### Error: "Domain already exists"
- El subdominio ya está en uso
- Cambia el nombre del subdominio en el ejemplo

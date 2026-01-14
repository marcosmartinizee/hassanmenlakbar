# 🚀 Inicio Rápido - Zesty.io Instance Manager

## ⚡ Configuración en 5 Minutos

### Paso 1: Obtener Token de Zesty.io (2 minutos)

1. Ve a **https://accounts.zesty.io/login**
2. Inicia sesión con tu cuenta
3. Selecciona cualquier instancia (o crea una nueva)
4. Ve a **Editor** → **External Editing**
5. **Copia el token** que aparece

### Paso 2: Configurar la Aplicación (1 minuto)

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo de configuración
cp .env.example .env

# 3. Editar .env y pegar tu token
nano .env  # o usa tu editor favorito
```

En el archivo `.env`, pega tu token:
```env
ZESTY_AUTH_TOKEN=tu_token_copiado_aqui
ZESTY_EMAIL=tu_email@ejemplo.com
```

### Paso 3: Verificar Conexión (30 segundos)

```bash
npm start verify
```

Si ves `✓ Autenticación verificada correctamente`, ¡estás listo!

### Paso 4: Ejecutar tu Primera Acción (1 minuto)

#### Opción A: Listar tus Instancias

```bash
npm start list
```

#### Opción B: Crear Nueva Instancia con Subdominios

```bash
node examples/ejemplo-basico.js
```

#### Opción C: Flujo Completo Personalizado

Edita `src/index.js` y modifica la configuración:

```javascript
const config = {
  // Crear nueva instancia
  instanceName: 'Mi Proyecto Web',
  
  // Agregar subdominios
  subdomains: [
    'miproyecto',
    'miproyecto-dev',
  ],
  
  // Subir archivos (opcional)
  mediaFiles: [
    // './ruta/a/imagen.jpg',
  ],
  
  // Subir HTML (opcional)
  htmlFiles: [
    // './ruta/a/index.html',
  ],
};
```

Luego ejecuta:
```bash
npm start
```

---

## 📚 ¿Qué Puedes Hacer?

### 1. Gestionar Instancias

```bash
# Listar todas las instancias
npm start list

# Crear nueva instancia
npm start create "Nombre de Mi Instancia"

# Ver dominios de una instancia
npm start domains 8-xyz123-abc456
```

### 2. Agregar Múltiples Subdominios

```javascript
// En src/index.js o crea tu propio script
const manager = new ZestyInstanceManager();

await manager.addSubdomains('8-xyz123-abc456', [
  'app1',
  'app2',
  'app3',
  'app-dev',
  'app-staging',
], 'live');
```

### 3. Subir Archivos

```javascript
// Subir fotos
await manager.uploadFiles('8-xyz123-abc456', [
  './fotos/logo.png',
  './fotos/banner.jpg',
  './fotos/galeria/foto1.jpg',
]);

// Subir HTML
await manager.uploadHtmlFiles('8-xyz123-abc456', [
  './paginas/index.html',
  './paginas/contacto.html',
]);
```

---

## 🎯 Ejemplos Listos para Usar

### Ejemplo 1: Crear Instancia Básica

```bash
node examples/ejemplo-basico.js
```

**Qué hace:**
- ✅ Verifica autenticación
- ✅ Crea nueva instancia
- ✅ Agrega 2 subdominios
- ✅ Muestra URLs de acceso

### Ejemplo 2: Subir Archivos

```bash
# Primero configura INSTANCE_ZUID en .env
echo "INSTANCE_ZUID=8-tu-instance-zuid" >> .env

# Ejecuta el ejemplo
node examples/ejemplo-subir-archivos.js
```

**Qué hace:**
- ✅ Crea archivos de ejemplo
- ✅ Sube archivo multimedia
- ✅ Sube archivo HTML
- ✅ Limpia archivos temporales

### Ejemplo 3: Múltiples Subdominios

```bash
# Configura INSTANCE_ZUID en .env
node examples/ejemplo-multiples-subdominios.js
```

**Qué hace:**
- ✅ Crea subdominios por ambiente (dev, staging, qa, prod)
- ✅ Crea subdominios por función (blog, docs, api)
- ✅ Lista todos los dominios

---

## 🔧 Comandos Útiles

```bash
# Ver ayuda
npm start

# Verificar autenticación
npm start verify

# Listar instancias
npm start list

# Crear instancia
npm start create "Nombre"

# Ver dominios
npm start domains 8-xyz123-abc456

# Ejecutar tests
npm test

# Tests completos (crea recursos)
RUN_CREATE_TESTS=true npm test
```

---

## 📖 Documentación Completa

- **README.md** - Documentación principal y referencia completa
- **GUIA_COMPLETA.md** - Casos de uso avanzados y ejemplos detallados
- **FORMATOS_URL_API.md** - Todos los endpoints y formatos de URL
- **RESUMEN_APLICACION.md** - Resumen de funcionalidades
- **examples/README.md** - Guía de ejemplos

---

## 💡 Tips Rápidos

### Obtener ZUID de una Instancia

```bash
npm start list
# Copia el ZUID que aparece (formato: 8-xyz123-abc456)
```

### Usar Instancia Existente

En `.env`:
```env
INSTANCE_ZUID=8-xyz123-abc456
```

En tu código:
```javascript
const instanceZuid = process.env.INSTANCE_ZUID;
```

### Crear Subdominios Rápidamente

```javascript
import { DomainService } from './src/services/domain.service.js';

// Generar sugerencias automáticas
const sugerencias = DomainService.generateSubdomainSuggestions('miapp', 5);
console.log(sugerencias);
// ['miapp.zesty.dev', 'miapp-app.zesty.dev', ...]

// Agregar todos
await DomainService.createMultipleSubdomains(
  instanceZuid,
  sugerencias,
  'live'
);
```

---

## 🐛 Solución Rápida de Problemas

### ❌ Error: "Authentication token is required"

**Solución:**
```bash
# Verifica que .env existe
cat .env

# Debe contener:
ZESTY_AUTH_TOKEN=tu_token_aqui

# Verifica el token
npm start verify
```

### ❌ Error: "File not found"

**Solución:**
```bash
# Usa rutas absolutas o verifica que el archivo existe
ls -la ./ruta/a/archivo.jpg

# O usa rutas absolutas
/ruta/completa/a/archivo.jpg
```

### ❌ Error: "Domain already exists"

**Solución:**
- El subdominio ya está en uso
- Cambia el nombre del subdominio
- O elimina el dominio existente primero

### ❌ Error: "Instance not found"

**Solución:**
```bash
# Lista tus instancias
npm start list

# Copia el ZUID correcto
# Formato: 8-xyz123-abc456
```

---

## 🎓 Próximos Pasos

1. **Explora los ejemplos:**
   ```bash
   ls examples/
   node examples/ejemplo-basico.js
   ```

2. **Lee la documentación:**
   - Empieza con README.md
   - Luego GUIA_COMPLETA.md para casos avanzados

3. **Personaliza tu flujo:**
   - Edita `src/index.js`
   - Modifica el objeto `config`
   - Ejecuta `npm start`

4. **Crea tus propios scripts:**
   ```javascript
   import { ZestyInstanceManager } from './src/index.js';
   
   const manager = new ZestyInstanceManager();
   // Tu código aquí
   ```

---

## ✅ Checklist de Inicio

- [ ] Node.js 18+ instalado
- [ ] `npm install` ejecutado
- [ ] Archivo `.env` creado
- [ ] Token de Zesty.io configurado
- [ ] `npm start verify` exitoso
- [ ] Primer ejemplo ejecutado

---

## 🚀 ¡Listo para Empezar!

Ya tienes todo configurado. Ahora puedes:

✅ Crear instancias de Zesty.io
✅ Agregar múltiples subdominios
✅ Subir archivos multimedia
✅ Gestionar archivos HTML
✅ Automatizar todo el proceso

**¡Comienza ahora con:**
```bash
node examples/ejemplo-basico.js
```

---

**¿Necesitas ayuda?** Consulta README.md o GUIA_COMPLETA.md para más detalles.

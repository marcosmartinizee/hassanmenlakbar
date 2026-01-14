# Zesty.io Instance Manager

Complete Node.js application to create Zesty.io instances, upload photos and HTML files, and manage multiple subdomains.

## Features

- **Instance Management**: Create and manage Zesty.io instances
- **File Upload**: Upload photos, HTML files, and other media to instances
- **Domain Management**: Add and manage multiple subdomains and custom domains
- **Complete API Coverage**: Full support for Zesty.io Instances, Media, and Accounts APIs
- **CLI Tools**: Easy-to-use command-line interface
- **URL Format Support**: Comprehensive documentation of all Zesty.io URL formats

## Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

3. Configure your credentials:

```bash
cp .env.example .env
```

Edit `.env` and add your Zesty.io credentials:

```env
ZESTY_EMAIL=your-email@example.com
ZESTY_PASSWORD=your-password
```

## API Endpoints and Authentication

### Authentication

Zesty.io uses token-based authentication. You can authenticate in two ways:

1. **Email/Password Login**: The application will automatically log you in using credentials from `.env`
2. **Direct Token**: Set `ZESTY_TOKEN` in `.env` if you already have a token

### API Endpoints Used

- **Auth API**: `https://auth.api.zesty.io`
  - POST `/login` - User authentication
  - GET `/verify` - Token verification

- **Accounts API**: `https://accounts.api.zesty.io/v1`
  - GET/POST `/instances` - Instance management
  - GET/POST `/instances/{zuid}/domains` - Domain management

- **Instances API**: `https://{INSTANCE_ZUID}.api.zesty.io/v1`
  - GET/POST `/content/models` - Content models
  - GET/POST `/content/models/{model_zuid}/items` - Content items

- **Media Manager API**: `https://media-manager.api.zesty.io`
  - POST `/{instance_zuid}/files` - File upload
  - GET `/{instance_zuid}/bins` - Media bins
  - GET `/{instance_zuid}/groups` - Media groups

## Usage

### Programmatic API

```javascript
import ZestyManager from './src/index.js';

const manager = new ZestyManager();
await manager.initialize();

// Create instance
const instance = await manager.createInstance('My Instance');

// Upload files
const results = await manager.uploadFiles(
  instance.data.ZUID,
  ['photo1.jpg', 'photo2.png', 'index.html']
);

// Add domains
await manager.addDomains(
  instance.data.ZUID,
  ['subdomain1.zesty.dev', 'subdomain2.zesty.dev']
);
```

### Complete Workflow

Create instance, upload files, and add domains in one step:

```javascript
const result = await manager.completeWorkflow({
  instanceName: 'My Website',
  filePaths: ['./images/*.jpg', './index.html'],
  domains: ['site1.zesty.dev', 'site2.zesty.dev'],
  branch: 'live'
});
```

## CLI Tools

### Create Instance

```bash
# Basic instance creation
node src/cli/create-instance.js "My Instance"

# With blueprint
node src/cli/create-instance.js "My Instance" --blueprint 6-xyz123

# With ecosystem
node src/cli/create-instance.js "My Instance" --ecosystem 7-abc456
```

### Upload Files

```bash
# Upload single file
node src/cli/upload-files.js 8-instance123 photo.jpg

# Upload multiple files
node src/cli/upload-files.js 8-instance123 photo1.jpg photo2.png index.html

# Upload with glob pattern
node src/cli/upload-files.js 8-instance123 "./images/*.jpg"

# Upload with options
node src/cli/upload-files.js 8-instance123 photo.jpg \
  --title "My Photo" \
  --bin 9-bin123 \
  --group 10-group456
```

### Manage Domains

```bash
# List all domains for an instance
node src/cli/manage-domains.js list 8-instance123

# Add single domain
node src/cli/manage-domains.js add 8-instance123 mysite.zesty.dev

# Add to dev branch
node src/cli/manage-domains.js add 8-instance123 dev.mysite.com --branch dev

# Add multiple domains
node src/cli/manage-domains.js add-multiple 8-instance123 \
  site1.zesty.dev site2.zesty.dev site3.zesty.dev

# Generate subdomain names
node src/cli/manage-domains.js generate myproject 10

# Show all URL formats
node src/cli/manage-domains.js url-formats

# Delete domain
node src/cli/manage-domains.js delete 8-instance123 11-domain456
```

## Zesty.io URL Formats

The application supports and documents all Zesty.io URL formats:

### 1. Default Domain
- **Format**: `{instance-hash}.zesty.dev`
- **Example**: `8-abc123def.zesty.dev`
- **Use**: Automatically assigned to every instance

### 2. Vanity Domain
- **Format**: `{custom-name}.zesty.dev`
- **Example**: `my-site.zesty.dev`
- **Use**: Custom subdomain on zesty.dev

### 3. Preview/Dev Domain
- **Format**: `{instance-hash}-dev.zesty.dev`
- **Example**: `8-abc123def-dev.zesty.dev`
- **Use**: Development/staging environment

### 4. Custom Domain
- **Format**: `{your-domain}.{tld}`
- **Example**: `www.example.com`
- **Use**: Your own domain with DNS configuration

### 5. API Endpoint
- **Format**: `https://{INSTANCE_ZUID}.api.zesty.io/v1`
- **Example**: `https://8-abc123def.api.zesty.io/v1`
- **Use**: REST API access

### 6. Media CDN
- **Format**: `https://{cdn-hash}.zestyio.com/{file-path}`
- **Example**: `https://abc123.zestyio.com/image.jpg`
- **Use**: CDN-hosted media files

### 7. Manager UI
- **Format**: `https://{INSTANCE_ZUID}.manager.zesty.io`
- **Example**: `https://8-abc123def.manager.zesty.io`
- **Use**: Content management interface

## Supported File Types

The application supports uploading various file types:

- **Images**: JPG, JPEG, PNG, GIF, SVG, WebP
- **Documents**: HTML, CSS, JS, JSON, PDF, XML, TXT, MD
- **Media**: MP4, MP3
- **Fonts**: WOFF, WOFF2, TTF, OTF
- **Archives**: ZIP

## API Modules

### ZestyAuth
Handles authentication and token management.

```javascript
import ZestyAuth from './src/api/auth.js';

const auth = new ZestyAuth();
await auth.login();
const token = auth.getToken();
```

### ZestyInstances
Manages instance creation and configuration.

```javascript
import ZestyInstances from './src/api/instances.js';

const instances = new ZestyInstances(auth);
const newInstance = await instances.createInstance({ name: 'My Site' });
const allInstances = await instances.getInstances();
```

### ZestyMedia
Handles file uploads to media library.

```javascript
import ZestyMedia from './src/api/media.js';

const media = new ZestyMedia(auth);
const result = await media.uploadFile(instanceZUID, './photo.jpg', {
  title: 'My Photo',
  binId: '9-bin123'
});
```

### ZestyDomains
Manages domains and subdomains.

```javascript
import ZestyDomains from './src/api/domains.js';

const domains = new ZestyDomains(auth);
await domains.addDomain(instanceZUID, {
  domain: 'mysite.zesty.dev',
  branch: 'live'
});
```

## Advanced Features

### Batch Operations

```javascript
// Create multiple instances
const instances = [];
for (let i = 1; i <= 5; i++) {
  const instance = await manager.createInstance(`Site ${i}`);
  instances.push(instance);
}

// Upload files to multiple instances
for (const instance of instances) {
  await manager.uploadFiles(instance.data.ZUID, ['./index.html']);
}
```

### Subdomain Generation

```javascript
import ZestyDomains from './src/api/domains.js';

const domains = new ZestyDomains(auth);
const subdomains = domains.generateSubdomains('myproject', 50);
// Generates: myproject-1.zesty.dev, myproject-2.zesty.dev, ..., myproject-50.zesty.dev

await manager.addDomains(instanceZUID, subdomains);
```

### Error Handling

```javascript
try {
  const result = await manager.uploadFiles(instanceZUID, filePaths);

  result.forEach(file => {
    if (file.success) {
      console.log(`✓ ${file.file}`);
    } else {
      console.error(`✗ ${file.file}: ${file.error}`);
    }
  });
} catch (error) {
  console.error('Upload failed:', error.message);
}
```

## Research Findings

This application was built based on comprehensive research of the Zesty.io API:

### Authentication Methods
- Token-based authentication with 90-day validity
- Email/password login via Auth API
- Admin/Owner role required for token creation
- Session tokens extend automatically with activity

### Instance Creation
- Instances identified by ZUID (Zesty Universal IDentifier)
- Support for blueprints and ecosystems
- Automatic API endpoint generation
- Manager UI access at `{ZUID}.manager.zesty.io`

### File Upload Capabilities
- Multipart form-data upload via Media Manager API
- Support for all major file types
- Automatic CDN distribution via Google Cloud Platform
- Global edge POP propagation
- Media bins and groups for organization

### Domain Management
- Support for zesty.dev vanity domains
- Custom domain configuration
- Separate live and dev branches
- DNS configuration for custom domains
- Automatic SSL certificate provisioning

## Troubleshooting

### Authentication Issues
- Ensure credentials in `.env` are correct
- Check token hasn't expired (90-day limit)
- Verify account has Admin or Owner role

### Upload Issues
- Check file paths are correct
- Verify file types are supported
- Ensure instance ZUID is valid
- Check file size limits

### Domain Issues
- Validate domain format is correct
- Ensure domain isn't already in use
- Check DNS configuration for custom domains
- Verify branch (live/dev) is correct

## API Documentation Sources

- [Zesty.io Documentation](https://docs.zesty.io)
- [Instances API](https://docs.zesty.io/docs/instances-api)
- [Accounts API](https://docs.zesty.io/reference/accounts-api-reference)
- [Auth API](https://docs.zesty.io/docs/auth-api)
- [Media Upload](https://docs.zesty.io/docs/upload-files)

## License

MIT

## Support

For Zesty.io API support, visit [Zesty.io Documentation](https://docs.zesty.io) or contact Zesty.io support.
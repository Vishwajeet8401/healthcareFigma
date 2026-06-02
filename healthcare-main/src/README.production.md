# MediCare Pro - Production Deployment Guide

## Environment Configuration

MediCare Pro supports two environments with automatic detection:

### Development Environment
- **URL**: `http://localhost:8080`
- **Hostname Detection**: `localhost` or `127.0.0.1`
- **Features**:
  - Debug mode enabled
  - 30-second API timeout
  - 3 retry attempts
  - Real-time updates enabled

### Production Environment
- **URL**: `https://tools.infinitiosoftware.com/appointment`
- **Hostname Detection**: `tools.infinitiosoftware.com`
- **Features**:
  - Debug mode disabled
  - 60-second API timeout
  - 5 retry attempts
  - Analytics enabled
  - Real-time updates enabled

## Automatic Environment Detection

The application automatically detects the environment based on the browser's hostname:
- If hostname is `localhost` or `127.0.0.1` → Development mode
- Otherwise → Production mode

## Manual Environment Override

Users can manually switch environments using the Environment Indicator:
1. Click the environment badge in the bottom-left corner
2. Click "Configure" in the expanded panel
3. Switch to the desired environment

Note: Manual override persists in `localStorage` and requires page reload.

## Environment Indicator Features

The floating environment indicator provides:
- ✅ Current environment status
- ✅ Server connectivity check
- ✅ API configuration display
- ✅ Active features list
- ✅ Manual environment switching (dev only)
- ✅ Real-time server health monitoring

## API Service Features

The production-ready API service includes:
- ✅ Automatic retry with exponential backoff
- ✅ Request timeout handling
- ✅ JWT token authentication
- ✅ Error handling and recovery
- ✅ File upload support
- ✅ Health check endpoint
- ✅ TypeScript type safety

## Deployment Checklist

### Development Deployment
```bash
# Run the development server
npm run dev

# The app will be available at:
# http://localhost:8080
```

### Production Deployment
```bash
# Build for production
npm run build

# Deploy the dist folder to:
# https://tools.infinitiosoftware.com/appointment

# Ensure the server routes all paths to index.html for SPA routing
```

## Server Configuration

### Apache (.htaccess)
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /appointment/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /appointment/index.html [L]
</IfModule>
```

### Nginx
```nginx
location /appointment/ {
  try_files $uri $uri/ /appointment/index.html;
}
```

## Environment Variables

The system uses runtime environment detection instead of build-time variables:

```typescript
// config/environment.ts
const environments = {
  development: {
    apiUrl: 'http://localhost:8080',
    wsUrl: 'ws://localhost:8080',
    features: { ... }
  },
  production: {
    apiUrl: 'https://tools.infinitiosoftware.com/appointment',
    wsUrl: 'wss://tools.infinitiosoftware.com/appointment',
    features: { ... }
  }
}
```

## API Integration

### Basic Usage
```typescript
import { api } from './services/api';

// GET request
const response = await api.get('/patients');

// POST request
const result = await api.post('/patients', {
  name: 'John Doe',
  age: 30
});

// File upload
const uploadResult = await api.uploadFile('/upload', file, {
  category: 'medical-report'
});
```

### Response Handling
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  statusCode?: number;
}
```

## Security Features

- ✅ Automatic JWT token management
- ✅ Secure authentication headers
- ✅ HTTPS in production
- ✅ XSS protection
- ✅ CORS handling
- ✅ Request timeout limits
- ✅ Retry attack prevention

## Monitoring & Health Checks

The system includes built-in health monitoring:
- Server status check every 30 seconds
- Visual status indicators (online/offline/checking)
- Connection error recovery
- Automatic reconnection attempts

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Performance Optimizations

- ✅ Code splitting
- ✅ Lazy loading
- ✅ Asset optimization
- ✅ Caching strategies
- ✅ Debounced API calls
- ✅ Optimistic UI updates

## Troubleshooting

### Environment Not Switching
1. Clear localStorage: `localStorage.removeItem('MEDICARE_ENV')`
2. Hard refresh the browser: `Ctrl+Shift+R` or `Cmd+Shift+R`

### API Connection Errors
1. Check the environment indicator for server status
2. Verify API endpoint configuration in `/config/environment.ts`
3. Check browser console for detailed error messages
4. Ensure CORS is configured on the backend

### Authentication Issues
1. Verify JWT token in localStorage/sessionStorage
2. Check token expiration
3. Ensure Authorization header is being sent
4. Verify backend authentication middleware

## Support

For deployment assistance:
- 📧 Email: support@medicarepro.com
- 📞 Phone: +91 1800-MEDICARE
- 💬 Live Chat: Available 24/7

---

**Version**: 2.5.1  
**Last Updated**: December 31, 2025  
**License**: Enterprise

# MediCare Pro - Complete Deployment & Integration Guide

## 🎯 Complete Application Stack

### Frontend
- **Technology**: React 18 + TypeScript + Vite
- **UI Framework**: Tailwind CSS 4.0
- **State Management**: React Hooks
- **API Client**: Axios with interceptors
- **Location**: Root directory (`/`)

### Backend
- **Technology**: Java 17 + Spring Boot 3.2.0
- **Database**: PostgreSQL 14+ (or MySQL 8+)
- **Authentication**: JWT (JSON Web Tokens)
- **API Documentation**: Swagger/OpenAPI 3.0
- **Location**: `/backend` directory

## 🚀 Full Stack Deployment

### Step 1: Database Setup

```sql
-- Create database
CREATE DATABASE medicare_pro;

-- Create user
CREATE USER medicare_admin WITH PASSWORD 'secure_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE medicare_pro TO medicare_admin;
```

### Step 2: Backend Deployment

```bash
# Navigate to backend directory
cd backend

# Configure application.yml
# Update database credentials, JWT secret, CORS origins

# Build the application
mvn clean package -DskipTests

# Run the application
java -jar target/medicare-pro-1.0.0.jar \
  --spring.profiles.active=prod \
  --server.port=8080 \
  --spring.datasource.url=jdbc:postgresql://localhost:5432/medicare_pro \
  --spring.datasource.username=medicare_admin \
  --spring.datasource.password=secure_password \
  --jwt.secret=your_production_secret_key_here
```

### Step 3: Frontend Deployment

```bash
# Build frontend for production
npm run build

# The built files will be in /dist directory
# Deploy to your web server or CDN
```

## 🔗 Frontend-Backend Integration

### 1. API Service Configuration

The frontend automatically detects the environment and uses the appropriate API URL:

**Development**: `http://localhost:8080/appointment`
**Production**: `https://tools.infinitiosoftware.com/appointment`

### 2. Making API Calls from Frontend

```typescript
import { api } from './services/api';
import { envManager } from './config/environment';

// Example: Create a patient
const createPatient = async (patientData: any) => {
  const tenantId = localStorage.getItem('tenantId');
  
  const response = await api.post('/api/v1/patients', patientData, {
    'X-Tenant-ID': tenantId,
    'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
  });
  
  if (response.success) {
    console.log('Patient created:', response.data);
  } else {
    console.error('Error:', response.error);
  }
};

// Example: Get all patients
const getPatients = async (page = 0, size = 20) => {
  const tenantId = localStorage.getItem('tenantId');
  
  const response = await api.get(
    `/api/v1/patients?page=${page}&size=${size}`,
    {
      'X-Tenant-ID': tenantId,
      'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
    }
  );
  
  return response.data;
};
```

### 3. Authentication Flow

```typescript
// Login
const login = async (username: string, password: string) => {
  const response = await api.post('/auth/login', {
    username,
    password
  });
  
  if (response.success) {
    const { token, user, hospitalId } = response.data;
    
    // Store authentication data
    localStorage.setItem('auth_token', token);
    localStorage.setItem('tenantId', hospitalId.toString());
    localStorage.setItem('user', JSON.stringify(user));
    
    return true;
  }
  
  return false;
};

// Logout
const logout = () => {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('tenantId');
  localStorage.removeItem('user');
};
```

## 📊 Complete API Integration Examples

### Patient Module Integration

```typescript
// services/patientService.ts
import { api } from './api';

export const patientService = {
  // Create patient
  create: async (patientData: PatientRequest) => {
    return await api.post('/api/v1/patients', patientData);
  },
  
  // Get all patients
  getAll: async (page = 0, size = 20) => {
    return await api.get(`/api/v1/patients?page=${page}&size=${size}`);
  },
  
  // Get patient by ID
  getById: async (id: number) => {
    return await api.get(`/api/v1/patients/${id}`);
  },
  
  // Search patients
  search: async (query: string, page = 0) => {
    return await api.get(`/api/v1/patients/search?query=${query}&page=${page}`);
  },
  
  // Update patient
  update: async (id: number, patientData: PatientRequest) => {
    return await api.put(`/api/v1/patients/${id}`, patientData);
  },
  
  // Delete patient (soft delete)
  delete: async (id: number) => {
    return await api.delete(`/api/v1/patients/${id}`);
  },
  
  // Get by blood group
  getByBloodGroup: async (bloodGroup: string) => {
    return await api.get(`/api/v1/patients/blood-group/${bloodGroup}`);
  },
  
  // Get total count
  getCount: async () => {
    return await api.get('/api/v1/patients/count');
  },
  
  // Generate patient code
  generateCode: async () => {
    return await api.get('/api/v1/patients/generate-code');
  }
};
```

### React Component Example

```typescript
// components/PatientList.tsx
import { useState, useEffect } from 'react';
import { patientService } from '../services/patientService';

export function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    loadPatients();
  }, [page]);

  const loadPatients = async () => {
    setLoading(true);
    try {
      const response = await patientService.getAll(page, 20);
      if (response.success) {
        setPatients(response.data.content);
        setTotalPages(response.data.totalPages);
      }
    } catch (error) {
      console.error('Error loading patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this patient?')) {
      const response = await patientService.delete(id);
      if (response.success) {
        loadPatients(); // Reload list
      }
    }
  };

  return (
    <div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div>
          {patients.map((patient: any) => (
            <div key={patient.id}>
              <h3>{patient.fullName}</h3>
              <p>Code: {patient.patientCode}</p>
              <p>Phone: {patient.phone}</p>
              <button onClick={() => handleDelete(patient.id)}>
                Delete
              </button>
            </div>
          ))}
          
          {/* Pagination */}
          <div>
            <button 
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            <span>Page {page + 1} of {totalPages}</span>
            <button 
              disabled={page >= totalPages - 1}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
```

## 🔐 Security Implementation

### JWT Token Management

```typescript
// services/authInterceptor.ts
import { api } from './api';

// Add request interceptor
const setupInterceptors = () => {
  // Add auth token to all requests
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('auth_token');
      const tenantId = localStorage.getItem('tenantId');
      
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      if (tenantId) {
        config.headers['X-Tenant-ID'] = tenantId;
      }
      
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Handle response errors
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('auth_token');
        localStorage.removeItem('tenantId');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
};

setupInterceptors();
```

## 📦 Docker Compose Setup

```yaml
# docker-compose.yml
version: '3.8'

services:
  # PostgreSQL Database
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: medicare_pro
      POSTGRES_USER: medicare_admin
      POSTGRES_PASSWORD: secure_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  # Backend Service
  backend:
    build: ./backend
    ports:
      - "8080:8080"
    environment:
      SPRING_PROFILES_ACTIVE: prod
      DB_URL: jdbc:postgresql://postgres:5432/medicare_pro
      DB_USERNAME: medicare_admin
      DB_PASSWORD: secure_password
      JWT_SECRET: your_production_secret_key
    depends_on:
      - postgres

  # Frontend Service (Nginx)
  frontend:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./dist:/usr/share/nginx/html
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - backend

volumes:
  postgres_data:
```

## 🌐 Nginx Configuration

```nginx
# nginx.conf
server {
    listen 80;
    server_name tools.infinitiosoftware.com;
    
    # Frontend
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }
    
    # Backend API
    location /appointment/ {
        proxy_pass http://backend:8080/appointment/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 🧪 Testing the Integration

### Health Check
```bash
# Backend health
curl http://localhost:8080/appointment/actuator/health

# API test
curl -X GET \
  http://localhost:8080/appointment/api/v1/patients/count \
  -H 'X-Tenant-ID: 1' \
  -H 'Authorization: Bearer your_token'
```

### Frontend Environment Test
```typescript
// Test environment detection
console.log('Current environment:', envManager.getCurrentEnvironment());
console.log('API URL:', envManager.getApiUrl());
console.log('Is Production:', envManager.isProduction());
```

## 📈 Monitoring & Logging

### Backend Logs
```bash
# View logs
tail -f logs/medicare-pro.log

# Search for errors
grep ERROR logs/medicare-pro.log
```

### Frontend Monitoring
```typescript
// Error tracking
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
  // Send to monitoring service
});

// API error tracking
api.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.response?.data?.message
    });
    return Promise.reject(error);
  }
);
```

## 🎯 Production Checklist

### Backend
- [ ] Update JWT secret with strong random key
- [ ] Configure database with production credentials
- [ ] Enable HTTPS/SSL
- [ ] Set up database backups
- [ ] Configure logging level to WARN/ERROR
- [ ] Enable Actuator security
- [ ] Set up monitoring (Prometheus/Grafana)
- [ ] Configure connection pooling
- [ ] Enable database indexes
- [ ] Set up CDN for static assets

### Frontend
- [ ] Update API URLs in environment config
- [ ] Enable production build optimizations
- [ ] Configure CORS properly
- [ ] Set up error tracking (Sentry)
- [ ] Enable analytics
- [ ] Optimize images and assets
- [ ] Configure caching headers
- [ ] Set up CDN
- [ ] Enable HTTPS
- [ ] Test on multiple browsers

### Security
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Set up firewall rules
- [ ] Enable SQL injection protection
- [ ] Configure XSS protection
- [ ] Set up CSRF tokens
- [ ] Enable security headers
- [ ] Implement audit logging
- [ ] Set up intrusion detection

## 📞 Support & Maintenance

### Backup Strategy
```bash
# Database backup
pg_dump -U medicare_admin medicare_pro > backup_$(date +%Y%m%d).sql

# Restore database
psql -U medicare_admin medicare_pro < backup_20241231.sql
```

### Updates & Maintenance
```bash
# Backend updates
cd backend
mvn clean install
systemctl restart medicare-backend

# Frontend updates
npm run build
rsync -avz dist/ /var/www/medicare-pro/
```

---

**🎉 Congratulations!** Your complete production-ready MediCare Pro system is now deployed and integrated!

**Support**: support@medicarepro.com  
**Version**: 1.0.0  
**Last Updated**: December 31, 2025

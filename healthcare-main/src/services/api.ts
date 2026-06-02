// API Service Layer for MediCare Pro

import { envManager } from '../config/environment';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  statusCode?: number;
}

export interface ApiRequestConfig {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  timeout?: number;
  retryAttempts?: number;
}

class ApiService {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor() {
    this.baseUrl = envManager.getApiUrl();
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
  }

  private async fetchWithRetry(
    url: string,
    options: RequestInit,
    retryAttempts: number = 3,
    retryDelay: number = 1000
  ): Promise<Response> {
    try {
      const response = await fetch(url, options);
      if (response.ok || (response.status >= 400 && response.status < 500)) {
        return response;
      }
      throw new Error(`Server error: ${response.status}`);
    } catch (error) {
      if (retryAttempts <= 0) throw error;
      await new Promise(resolve => setTimeout(resolve, retryDelay));
      return this.fetchWithRetry(url, options, retryAttempts - 1, retryDelay * 2);
    }
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    const t = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
    return t && t !== 'undefined' && t !== 'null' ? t : null;
  }

  private getTenantId(): string | null {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem('auth_user') || sessionStorage.getItem('auth_user');
      if (raw && raw !== 'undefined' && raw !== 'null') {
        const user = JSON.parse(raw);
        return user?.tenantId != null ? String(user.tenantId) : null;
      }
    } catch { /* ignore */ }
    return null;
  }

  private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const headers = { ...this.defaultHeaders, ...customHeaders };

    const token = this.getAuthToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const tenantId = this.getTenantId();
    if (tenantId) headers['X-Tenant-ID'] = tenantId;

    return headers;
  }

  /**
   * Unwrap the backend ApiResponse envelope.
   * The Spring backend always returns { success, message, data: <payload> }.
   * We extract .data so every consumer gets the actual payload directly.
   */
  private unwrap<T>(raw: any): T {
    if (
      raw !== null &&
      typeof raw === 'object' &&
      'success' in raw &&
      'data' in raw
    ) {
      return raw.data as T;
    }
    return raw as T;
  }

  async request<T = any>(
    endpoint: string,
    config: ApiRequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const {
      method = 'GET',
      headers = {},
      body,
      timeout = envManager.getConfig().api.timeout,
      retryAttempts = envManager.getConfig().api.retryAttempts,
    } = config;

    const url = `${this.baseUrl}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await this.fetchWithRetry(
        url,
        {
          method,
          headers: this.getHeaders(headers),
          body: body ? JSON.stringify(body) : undefined,
          signal: controller.signal,
        },
        retryAttempts,
        envManager.getConfig().api.retryDelay
      );

      clearTimeout(timeoutId);

      const contentType = response.headers.get('content-type');
      const isJson = contentType?.includes('application/json');

      if (!response.ok) {
        const errorData = isJson
          ? await response.json()
          : { message: await response.text() };
        return {
          success: false,
          error: errorData.message || `Request failed with status ${response.status}`,
          statusCode: response.status,
        };
      }

      const raw = isJson ? await response.json() : await response.text();

      return {
        success: true,
        data: this.unwrap<T>(raw),
        statusCode: response.status,
      };
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        return { success: false, error: 'Request timeout. Please try again.' };
      }
      return {
        success: false,
        error: error.message || 'Network error. Please check your connection.',
      };
    }
  }

  async get<T = any>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET', headers });
  }

  async post<T = any>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'POST', body, headers });
  }

  async put<T = any>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PUT', body, headers });
  }

  async patch<T = any>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PATCH', body, headers });
  }

  async delete<T = any>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE', headers });
  }

  async uploadFile<T = any>(endpoint: string, file: File, additionalData?: Record<string, any>): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
      });
    }

    const url = `${this.baseUrl}${endpoint}`;
    const token = this.getAuthToken();
    const tenantId = this.getTenantId();
    const uploadHeaders: Record<string, string> = {};
    if (token)    uploadHeaders['Authorization'] = `Bearer ${token}`;
    if (tenantId) uploadHeaders['X-Tenant-ID']   = tenantId;

    try {
      const response = await fetch(url, { method: 'POST', headers: uploadHeaders, body: formData });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Upload failed' }));
        return { success: false, error: errorData.message || 'Upload failed', statusCode: response.status };
      }
      const raw = await response.json();
      return { success: true, data: this.unwrap<T>(raw), statusCode: response.status };
    } catch (error: any) {
      return { success: false, error: error.message || 'Upload failed' };
    }
  }

  // Health check — uses the Spring Boot Actuator endpoint
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.get('/actuator/health');
      return response.success;
    } catch {
      return false;
    }
  }
}

export const api = new ApiService();

// Environment Configuration for MediCare Pro

export type Environment = 'development' | 'production';

export interface EnvironmentConfig {
  name: Environment;
  apiUrl: string;
  wsUrl?: string;
  features: {
    enableAnalytics: boolean;
    enableNotifications: boolean;
    enableRealTimeUpdates: boolean;
    debugMode: boolean;
  };
  api: {
    timeout: number;
    retryAttempts: number;
    retryDelay: number;
  };
}

// VITE_API_BASE_URL in .env overrides the hardcoded dev URL.
// e.g.  VITE_API_BASE_URL=http://localhost:8080/appointment
const ENV_API_URL = (import.meta as any).env?.VITE_API_BASE_URL as string | undefined;

const environments: Record<Environment, EnvironmentConfig> = {
  development: {
    name: 'development',
    // Prefer the .env value; fall back to the default origin + context path
    apiUrl: ENV_API_URL ?? 'http://localhost:8080/appointment',
    wsUrl:  'ws://localhost:8080/appointment',
    features: {
      enableAnalytics: false,
      enableNotifications: true,
      enableRealTimeUpdates: true,
      debugMode: true,
    },
    api: {
      timeout: 30000,
      retryAttempts: 3,
      retryDelay: 1000,
    },
  },
  production: {
    name: 'production',
    apiUrl: ENV_API_URL ?? 'https://tools.infinitiosoftware.com/appointment',
    wsUrl:  'wss://tools.infinitiosoftware.com/appointment',
    features: {
      enableAnalytics: true,
      enableNotifications: true,
      enableRealTimeUpdates: true,
      debugMode: false,
    },
    api: {
      timeout: 60000,
      retryAttempts: 5,
      retryDelay: 2000,
    },
  },
};

class EnvironmentManager {
  private currentEnv: Environment;

  constructor() {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';

    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      this.currentEnv = 'development';
    } else {
      this.currentEnv = 'production';
    }

    // Allow manual override via localStorage
    const storedEnv = typeof window !== 'undefined'
      ? localStorage.getItem('MEDICARE_ENV') as Environment
      : null;

    if (storedEnv && (storedEnv === 'development' || storedEnv === 'production')) {
      this.currentEnv = storedEnv;
    }
  }

  getConfig(): EnvironmentConfig {
    return environments[this.currentEnv];
  }

  getCurrentEnvironment(): Environment {
    return this.currentEnv;
  }

  setEnvironment(env: Environment): void {
    this.currentEnv = env;
    if (typeof window !== 'undefined') {
      localStorage.setItem('MEDICARE_ENV', env);
      window.location.reload();
    }
  }

  getApiUrl(endpoint: string = ''): string {
    return `${this.getConfig().apiUrl}${endpoint}`;
  }

  isProduction(): boolean {
    return this.currentEnv === 'production';
  }

  isDevelopment(): boolean {
    return this.currentEnv === 'development';
  }
}

export const envManager = new EnvironmentManager();
export const config = envManager.getConfig();

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { api } from '../services/api';

// ─── Types ───────────────────────────────────────────────
export interface UserProfile {
  id: number;
  email: string;
  fullName: string;
  firstName: string;
  lastName: string;
  roles: string[];
  tenantId: number;
  tenantName: string;
  profileImageUrl?: string;
  department?: string;
  designation?: string;
}

export type UserRole = 'ROLE_ADMIN' | 'ROLE_DOCTOR' | 'ROLE_RECEPTIONIST' |
                       'ROLE_NURSE' | 'ROLE_PHARMACIST' | 'ROLE_SUPER_ADMIN';

interface AuthState {
  token: string | null;
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login:  (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
  isAdmin: () => boolean;
  isDoctor: () => boolean;
}

// ─── Context ─────────────────────────────────────────────
const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Storage helpers ─────────────────────────────────────
const TOKEN_KEY = 'auth_token';
const USER_KEY  = 'auth_user';

function saveSession(token: string, user: UserProfile) {
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

function loadSession(): { token: string | null; user: UserProfile | null } {
  const token = sessionStorage.getItem(TOKEN_KEY) ?? localStorage.getItem(TOKEN_KEY);
  const raw   = sessionStorage.getItem(USER_KEY)  ?? localStorage.getItem(USER_KEY);

  // Guard against stale "undefined" / "null" strings or corrupt JSON
  let user: UserProfile | null = null;
  if (raw && raw !== 'undefined' && raw !== 'null') {
    try {
      user = JSON.parse(raw) as UserProfile;
    } catch {
      clearSession();
    }
  }

  const safeToken = token && token !== 'undefined' && token !== 'null' ? token : null;

  if (!safeToken || !user) {
    clearSession();
    return { token: null, user: null };
  }

  return { token: safeToken, user };
}

// ─── Provider ────────────────────────────────────────────
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    const { token, user } = loadSession();
    return { token, user, isAuthenticated: !!token && !!user, isLoading: false };
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const { token } = loadSession();
      if (!token && state.isAuthenticated) logout();
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [state.isAuthenticated]);

  const login = useCallback(async (email: string, password: string) => {
    setState(s => ({ ...s, isLoading: true }));
    try {
      // api.ts auto-unwraps the backend ApiResponse envelope, so
      // res.data is already { accessToken, refreshToken, user, ... }
      const res = await api.post<{ accessToken: string; user: UserProfile }>(
        '/api/v1/auth/login',
        { email, password }
      );

      if (!res.success || !res.data) {
        throw new Error((res as any).error || (res as any).message || 'Login failed. Check your credentials.');
      }

      const { accessToken, user } = res.data;

      if (!accessToken || !user) {
        throw new Error('Invalid response from server. Please try again.');
      }

      saveSession(accessToken, user);
      setState({ token: accessToken, user, isAuthenticated: true, isLoading: false });
    } catch (err: any) {
      setState(s => ({ ...s, isLoading: false }));
      throw err;
    }
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setState({ token: null, user: null, isAuthenticated: false, isLoading: false });
  }, []);

  const hasRole     = (role: string)    => state.user?.roles.includes(role) ?? false;
  const hasAnyRole  = (roles: string[]) => roles.some(r => state.user?.roles.includes(r)) ?? false;
  const isAdmin  = () => hasAnyRole(['ROLE_ADMIN', 'ROLE_SUPER_ADMIN']);
  const isDoctor = () => hasRole('ROLE_DOCTOR');

  return (
    <AuthContext.Provider value={{ ...state, login, logout, hasRole, hasAnyRole, isAdmin, isDoctor }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ────────────────────────────────────────────────
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

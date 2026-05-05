import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { setAccessToken } from '../api/axios';
import { logout as apiLogout } from '../api/auth.js';

interface AuthUser {
  _id: string;
  name: string;
  email: string;
}

interface LoginData {
  user?: AuthUser;
  _id?: string;
  name?: string;
  email?: string;
  accessToken?: string;
  access_token?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  initialized: boolean;
  login: (data: any) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const AUTH_STORAGE_KEY = 'learnifyAuth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (!stored) return null;
      const parsed: { user: AuthUser; accessToken: string } = JSON.parse(stored);
      return parsed.user;
    } catch {
      return null;
    }
  });

  const [initialized, setInitialized] = useState(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || initializedRef.current) return;

    const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed?.accessToken) {
          setAccessToken(parsed.accessToken);
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setUser(parsed.user);
        }
      } catch {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }

    initializedRef.current = true;
    setInitialized(true);
  }, []);

  const login = (data: LoginData) => {
    let authUser: AuthUser;
    
    if (data.user) {
      authUser = data.user;
    } else {
      if (!data._id || !data.name || !data.email) {
        throw new Error('User data incomplete in auth response');
      }
      authUser = { _id: data._id, name: data.name, email: data.email };
    }

    const accessToken = data.accessToken ?? data.access_token ?? null;
    if (!accessToken) {
      throw new Error('Access token missing in auth response');
    }

    const authPayload = { user: authUser, accessToken };
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authPayload));
    setAccessToken(accessToken);
    setUser(authUser);
  };

  const logout = async () => {
    try {
      await apiLogout();
    } catch (error) {
      console.error('Logout failed', error);
    }

    setUser(null);
    setAccessToken(null);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  return (
    <AuthContext.Provider value={{ user, initialized, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { api } from "@/lib/api";
import { User } from "@/lib/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string, role?: "student" | "teacher") => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Session is established via httpOnly cookie — just ask the server
    // if we currently have a valid session.
    api
      .getMe()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const data = await api.login(email, password);
    // The httpOnly cookie is set by the server in the Set-Cookie header.
    // We simply store the user payload returned in the response body.
    setUser(data.user);
  };

  const register = async (email: string, username: string, password: string, role: "student" | "teacher" = "student") => {
    const data = await api.register(email, username, password, role);
    setUser(data.user);
  };

  const logout = async () => {
    try {
      // Revoke the token server-side and clear the httpOnly cookie.
      await api.logout();
    } catch {
      // Even if the network call fails, clear local state.
    }
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

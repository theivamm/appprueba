"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface User {
  name: string;
  initials: string;
  rfc: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const MOCK_USER: User = {
  name: "Lorenzo Galván López",
  initials: "LGL",
  rfc: "GALL831127UE8",
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("auth_user");
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  });

  const login = (_password: string): boolean => {
    void _password;
    setUser(MOCK_USER);
    localStorage.setItem("auth_user", JSON.stringify(MOCK_USER));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

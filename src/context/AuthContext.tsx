import { useState } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContextDef";

const FAKE_USER = {
  username: "admin",
  password: "password123",
  token: "fake-jwt-token-xyz-123",
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ username: string; token: string } | null>(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (username: string, password: string): boolean => {
    if (username === FAKE_USER.username && password === FAKE_USER.password) {
      const loggedInUser = { username, token: FAKE_USER.token };
      setUser(loggedInUser);
      localStorage.setItem("user", JSON.stringify(loggedInUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
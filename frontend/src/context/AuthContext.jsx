import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../lib/api";

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* eslint-disable */
  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("bk_token");
      if (token) {
        try {
          const u = await authApi.me();
          setUser(u);
        } catch (e) {
          localStorage.removeItem("bk_token");
        }
      }
      setLoading(false);
    };
    init();
  }, []);
  /* eslint-enable */

  const register = async ({ name, email, password }) => {
    const data = await authApi.register({ name, email, password });
    localStorage.setItem("bk_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const login = async ({ email, password }) => {
    const data = await authApi.login({ email, password });
    localStorage.setItem("bk_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bk_token");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

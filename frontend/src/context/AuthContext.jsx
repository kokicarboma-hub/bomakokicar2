import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("bk_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        localStorage.removeItem("bk_user");
      }
    }
    setLoading(false);
  }, []);

  // Mock auth - will be replaced by backend integration
  const register = async ({ name, email, password }) => {
    const usersDb = JSON.parse(localStorage.getItem("bk_users_db") || "[]");
    if (usersDb.find((u) => u.email === email)) {
      throw new Error("Email je već registrovan.");
    }
    const newUser = { id: Date.now().toString(), name, email, password };
    usersDb.push(newUser);
    localStorage.setItem("bk_users_db", JSON.stringify(usersDb));
    const sessionUser = { id: newUser.id, name, email };
    setUser(sessionUser);
    localStorage.setItem("bk_user", JSON.stringify(sessionUser));
    return sessionUser;
  };

  const login = async ({ email, password }) => {
    const usersDb = JSON.parse(localStorage.getItem("bk_users_db") || "[]");
    const found = usersDb.find((u) => u.email === email && u.password === password);
    if (!found) {
      throw new Error("Pogrešan email ili lozinka.");
    }
    const sessionUser = { id: found.id, name: found.name, email: found.email };
    setUser(sessionUser);
    localStorage.setItem("bk_user", JSON.stringify(sessionUser));
    return sessionUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bk_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

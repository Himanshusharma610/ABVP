import { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await authApi.getMe();
      setAdmin(res.data.data);
    } catch {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_data");
    } finally {
      setLoading(false);
    }
  }

  async function login(username, password) {
    const res = await authApi.login({ username, password });
    const { token, admin: adminData } = res.data.data;
    localStorage.setItem("admin_token", token);
    localStorage.setItem("admin_data", JSON.stringify(adminData));
    setAdmin(adminData);
    return res.data;
  }

  function logout() {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_data");
    setAdmin(null);
  }

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

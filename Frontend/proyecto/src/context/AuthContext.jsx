import { createContext, useContext, useEffect, useState } from "react";
import http from "../api/http";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuth = !!token;
  const isAdmin = user?.rol === "Administrador";

  async function fetchMe() {
    try {
      const { data } = await http.get("/users/me");
      setUser(data.user || data); // por si tu backend devuelve {user:{...}} o directamente user
    } catch {
      setUser(null);
      setToken("");
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      fetchMe();
    } else {
      localStorage.removeItem("token");
      setUser(null);
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function login(email, password) {
    const { data } = await http.post("/users/login", { email, password });
    // tu backend probablemente devuelve { token, user } o { token }
    setToken(data.token);
    if (data.user) setUser(data.user);
    return data;
  }

  async function register(nombre, email, password) {
    const { data } = await http.post("/users/register", { nombre, email, password });
    return data;
  }

  function logout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, isAuth, isAdmin, login, register, logout, fetchMe }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

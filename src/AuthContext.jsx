import { useState } from "react";
import { AuthCtx } from "./authState";
import api from "./api";

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    setToken(data.token);
  };

  const logout = () => { localStorage.removeItem("token"); setToken(null); };

  const register = (payload) => api.post("/auth/register", payload);
  const registerTeacher = (payload) => api.post("/auth/register-teacher", payload);

  return (
    <AuthCtx.Provider value={{ token, login, logout, register, registerTeacher }}>
      {children}
    </AuthCtx.Provider>
  );
}

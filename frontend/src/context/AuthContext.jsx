import { createContext, useContext, useState } from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);

// El token JWT dura 1 hora. Si ya venció, se descarta la sesión guardada.
const expirado = (token) => {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload)).exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

const sesionGuardada = () => {
  const s = JSON.parse(localStorage.getItem('sesion'));
  return s && !expirado(s.token) ? s : null;
};

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(sesionGuardada);

  const login = async (email, password) => {
    const datos = await api.login({ email, password });
    localStorage.setItem('sesion', JSON.stringify(datos));
    setUsuario(datos);
    return datos;
  };

  const registrar = (datos) => api.registro(datos);

  const logout = () => {
    localStorage.removeItem('sesion');
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

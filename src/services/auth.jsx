// auth.jsx
import { useEffect } from 'react';

const DEFAULT_EXPIRES_IN = 60 * 60 * 1000; 

export const setAuth = ({ userId, userEmail, userName, userRole,carritoId }) => {
  const authData = {
    isAuthenticated: true,
    userId,
    userEmail,
    userName,
    userRole, // ← Agregado: guardar el rol
    carritoId,
    timestamp: Date.now(),
    expiresIn: DEFAULT_EXPIRES_IN
  };
  localStorage.setItem('auth', JSON.stringify(authData));
};

export const clearAuth = () => {
  localStorage.removeItem('auth');
};

export const isAuthenticated = () => {
  const authData = JSON.parse(localStorage.getItem('auth') || '{}');
  if (!authData.isAuthenticated) return false;
  const active = Date.now() - authData.timestamp < authData.expiresIn;
  if (!active) clearAuth();
  return active;
};

export const getAuth = () => {
  const authData = JSON.parse(localStorage.getItem('auth') || '{}');
  if (authData.isAuthenticated && Date.now() - authData.timestamp < authData.expiresIn) {
    return authData;
  }
  return null;
};

// ← NUEVAS FUNCIONES PARA ROLES
export const isAdmin = () => {
  const authData = getAuth();
  if (!authData) return false;
  // IdRol 1 = Administrador
  return authData.userRole === 1 || authData.userRole === '1';
};

export const isCliente = () => {
  const authData = getAuth();
  if (!authData) return false;
  // IdRol 2 = Cliente
  return authData.userRole === 2 || authData.userRole === '2';
};
export const getCarritoId = () => {
  const authData = getAuth();
  return authData?.carritoId || null;
};

export const getUserRole = () => {
  const authData = getAuth();
  return authData?.userRole || null;
};

export const getCurrentUser = () => {
  return getAuth();
};


export const useActivityTimeout = (expiresIn = DEFAULT_EXPIRES_IN) => {
  useEffect(() => {
    const updateTimestamp = () => {
      const authData = JSON.parse(localStorage.getItem('auth') || '{}');
      if (authData.isAuthenticated) {
        authData.timestamp = Date.now();
        localStorage.setItem('auth', JSON.stringify(authData));
      }
    };

    const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'];
    events.forEach(e => window.addEventListener(e, updateTimestamp));

    return () => events.forEach(e => window.removeEventListener(e, updateTimestamp));
  }, [expiresIn]);
};
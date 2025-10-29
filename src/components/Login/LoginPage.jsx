import React, { useState } from 'react';
import LoginView from './LoginView';
import LoginService from '../../services/loginService';
import CarritoService from '../../services/carritoService';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { setAuth } from '../../services/auth';

const loginService = new LoginService();
const carritoService = new CarritoService();
const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (email, password, rememberMe) => {
    setLoading(true);
    setError(null);
    
    try {
      const usuario = await loginService.Login(email, password);
      if (!usuario) {
        throw new Error('Credenciales incorrectas');
      }
      if (usuario.Estado !== 'true' && usuario.Estado !== true) {
        throw new Error('Usuario inactivo. Contacta al administrador.');
      }
      const carrito = await carritoService.obtenerCarritoPorUsuario(usuario.IdUsuario);

    const authData = {
      userId: usuario.IdUsuario,
      userEmail: usuario.Email,
      userName: `${usuario.Nombres} ${usuario.Apellidos}`,
      userRole: parseInt(usuario.IdRol),
      carritoId: carrito?.IdCarrito || null
    };


    setAuth(authData); 

      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      } else {
        localStorage.removeItem('rememberMe');
      }

      message.success(`¡Bienvenido ${usuario.Nombres} ${usuario.Apellidos}!`);
      navigate('/home');

    } catch (err) {
      console.error('Error en login:', err);
      const errorMessage = err.message || 'Error al iniciar sesión';
      setError(errorMessage);
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateRegister = () => {
    navigate('/register');
  };

  return (
    <LoginView
      loading={loading}
      error={error}
      onLogin={handleLogin}
      onNavigateRegister={handleNavigateRegister}  
    />
  );
};

export default LoginPage;
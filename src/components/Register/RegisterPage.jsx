import React from 'react';
import RegisterView from './RegisterView';
import UsuariosService from '../../services/usuariosService';
import { notification } from 'antd';
import { useNavigate } from 'react-router-dom';

const usuariosService = new UsuariosService();

const RegisterPage = () => {
  const navigate = useNavigate();

  const handleRegister = async (data) => {
    try {
      const nuevoUsuario = {
        Nombres: data.nombres,
        Apellidos: data.apellidos,
        Email: data.email,
        Telefono: data.telefono,
        Direccion: data.direccion,
        Password: data.password,
        Estado: true,
        IdRol: 2
      };

      console.log('📦 Enviando usuario (SOAP):', nuevoUsuario);

      await usuariosService.CrearUsuario(nuevoUsuario);

      notification.success({
        message: '✅ Usuario creado correctamente',
        description: 'Serás redirigido a la página de inicio de sesión.',
        placement: 'top',
        duration: 2.5,
        style: {
          textAlign: 'center',
          fontSize: '16px',
          fontWeight: 500,
        },
      });

      setTimeout(() => {
        navigate('/login');
      }, 2500);

    } catch (error) {
      console.error('❌ Error al registrar usuario:', error);

      notification.error({
        message: ' Error al registrar usuario',
        description: 'No se pudo crear el usuario. Intenta nuevamente.',
        placement: 'top',
        duration: 3,
        style: {
          textAlign: 'center',
          fontSize: '16px',
        },
      });
    }
  };

  return <RegisterView onRegister={handleRegister} />;
};

export default RegisterPage;

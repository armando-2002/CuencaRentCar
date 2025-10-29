
import React, { useEffect, useState } from 'react';
import UsuariosView from './UsuariosView';
import UsuariosService from '../../services/usuariosService';
import { message } from 'antd';

const usuariosService = new UsuariosService();

const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const cargarUsuarios = async () => {
    setLoading(true);
    setError(null);
    try {
      const datos = await usuariosService.ObtenerUsuarios();
      console.log("Usuarios cargados:", datos);
      setUsuarios(datos);
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los usuarios.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);


  const handleCrear = async (usuario) => {
    try {
      setLoading(true);
      await usuariosService.CrearUsuario(usuario);
      message.success('Usuario creado correctamente');
      await cargarUsuarios();
      return true;
    } catch (err) {
      console.error(err);
      message.error('Error al crear el usuario');
      return false;
    } finally {
      setLoading(false);
    }
  };


  const handleEditar = async (usuario) => {
    try {
      setLoading(true);
      await usuariosService.ActualizarUsuario(usuario);
      message.success('Usuario actualizado correctamente');
      await cargarUsuarios();
      return true;
    } catch (err) {
      console.error(err);
      message.error('Error al actualizar el usuario');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    try {
      setLoading(true);
      const resultado = await usuariosService.EliminarUsuario(id);
      await cargarUsuarios();
      return true;
    } catch (err) {
      console.error(err);
     
      return false;
    } finally {
      setLoading(false);
    }
  };
  return (
    <UsuariosView
      usuarios={usuarios}
      loading={loading}
      error={error}
      onCrear={handleCrear}
      onEditar={handleEditar}
      onEliminar={handleEliminar}
    />
  );
};

export default UsuariosPage;

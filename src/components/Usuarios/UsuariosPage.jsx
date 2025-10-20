import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUsuarios,eliminarUsuario } from '../../store/usuarios/thunks';
import UsuariosView from './UsuariosView';

const UsuariosPage = () => {
  const dispatch = useDispatch();
  const { usuarios, loading, error } = useSelector(state => state.usuarios);

  useEffect(() => {
    dispatch(getUsuarios());
  }, [dispatch]);

  const handleEliminar = (id) => {
    if (window.confirm('¿Está seguro de eliminar este usuario?')) {
      dispatch(eliminarUsuario(id));
    }
  };

  const handleEditar = (usuario) => {
    // Por ahora solo mostramos alert; luego podrías abrir un modal con formulario
    alert(`Editar usuario: ${usuario.IdCliente || usuario.id}`);
  };

  return (
    <UsuariosView
      usuarios={usuarios}
      loading={loading}
      error={error}
      onEditar={handleEditar}
      onEliminar={handleEliminar}
    />
  );
};

export default UsuariosPage;

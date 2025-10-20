import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAutos, crearAuto, actualizarAuto, eliminarAuto } from '../../store/autos/thunks';
import AutosView from './AutosView';

const AutosPage = () => {
  const dispatch = useDispatch();
  const { autos, loading, error } = useSelector(state => state.autos);

  useEffect(() => {
    dispatch(getAutos());
  }, [dispatch]);

  const handleCrear = async (auto) => {
    await dispatch(crearAuto(auto));
  };

  const handleEditar = async (id, auto) => {
    await dispatch(actualizarAuto(id, auto));
  };

  const handleEliminar = async (id) => {
    await dispatch(eliminarAuto(id));
  };

  return (
    <AutosView
      autos={autos}
      loading={loading}
      error={error}
      onCrear={handleCrear}
      onEditar={handleEditar}
      onEliminar={handleEliminar}
    />
  );
};

export default AutosPage;

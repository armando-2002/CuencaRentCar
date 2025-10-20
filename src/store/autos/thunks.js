import * as types from './types';
import {
  getAutosAPI,
  getAutoPorIdAPI,
  crearAutoAPI,
  actualizarAutoAPI,
  eliminarAutoAPI
} from './restCalls';

// Obtener todos los autos
export const getAutos = () => async (dispatch) => {
  dispatch({ type: types.GET_AUTOS_REQUEST });
  try {
    const response = await getAutosAPI();
    // Aquí el API retorna lista directamente o {autos, total, mensaje}
    dispatch({ type: types.GET_AUTOS_SUCCESS, payload: response.autos || response });
  } catch (error) {
    dispatch({ type: types.GET_AUTOS_FAILURE, payload: error });
  }
};

// Crear auto
export const crearAuto = (auto) => async (dispatch) => {
  dispatch({ type: types.CREATE_AUTO_REQUEST });
  try {
    const response = await crearAutoAPI(auto);
    dispatch({ type: types.CREATE_AUTO_SUCCESS, payload: response.auto });
  } catch (error) {
    dispatch({ type: types.CREATE_AUTO_FAILURE, payload: error });
  }
};

// Actualizar auto
export const actualizarAuto = (id, auto) => async (dispatch) => {
  dispatch({ type: types.UPDATE_AUTO_REQUEST });
  try {
    await actualizarAutoAPI(id, auto);
    dispatch({ type: types.UPDATE_AUTO_SUCCESS, payload: { id, auto } });
    dispatch(getAutos()); // refrescar lista
  } catch (error) {
    dispatch({ type: types.UPDATE_AUTO_FAILURE, payload: error });
  }
};

// Eliminar auto
export const eliminarAuto = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_AUTO_REQUEST });
  try {
    await eliminarAutoAPI(id);
    dispatch({ type: types.DELETE_AUTO_SUCCESS, payload: id });
    dispatch(getAutos()); // refrescar lista
  } catch (error) {
    dispatch({ type: types.DELETE_AUTO_FAILURE, payload: error });
  }
};

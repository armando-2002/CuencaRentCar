import * as types from './types';
import {
  getReservasAPI,
  getReservaPorIdAPI,
  crearReservaAPI,
  actualizarReservaAPI,
  eliminarReservaAPI
} from './restCalls';

// Obtener todas las reservas
export const getReservas = () => async (dispatch) => {
  dispatch({ type: types.GET_RESERVAS_REQUEST });
  try {
    const response = await getReservasAPI();
    // El API puede devolver array directo o {reservas, total, mensaje}
    const reservas = Array.isArray(response) ? response : (response.reservas || []);
    dispatch({ type: types.GET_RESERVAS_SUCCESS, payload: reservas });
  } catch (error) {
    dispatch({ type: types.GET_RESERVAS_FAILURE, payload: error.message || error });
  }
};

// Obtener reserva por ID
export const getReservaPorId = (id) => async (dispatch) => {
  dispatch({ type: types.GET_RESERVA_BY_ID_REQUEST });
  try {
    const response = await getReservaPorIdAPI(id);
    dispatch({ type: types.GET_RESERVA_BY_ID_SUCCESS, payload: response });
  } catch (error) {
    dispatch({ type: types.GET_RESERVA_BY_ID_FAILURE, payload: error.message || error });
  }
};

// Crear reserva
export const crearReserva = (reserva) => async (dispatch) => {
  dispatch({ type: types.CREATE_RESERVA_REQUEST });
  try {
    const response = await crearReservaAPI(reserva);
    // El API devuelve {mensaje, reserva}
    const nuevaReserva = response.reserva || response;
    dispatch({ type: types.CREATE_RESERVA_SUCCESS, payload: nuevaReserva });
    return { success: true, data: nuevaReserva };
  } catch (error) {
    dispatch({ type: types.CREATE_RESERVA_FAILURE, payload: error.message || error });
    return { success: false, error: error.message || error };
  }
};

// Actualizar reserva
export const actualizarReserva = (id, reserva) => async (dispatch) => {
  dispatch({ type: types.UPDATE_RESERVA_REQUEST });
  try {
    await actualizarReservaAPI(id, reserva);
    dispatch({ type: types.UPDATE_RESERVA_SUCCESS, payload: { id, reserva } });
    dispatch(getReservas()); // Refrescar lista
    return { success: true };
  } catch (error) {
    dispatch({ type: types.UPDATE_RESERVA_FAILURE, payload: error.message || error });
    return { success: false, error: error.message || error };
  }
};

// Eliminar reserva
export const eliminarReserva = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_RESERVA_REQUEST });
  try {
    await eliminarReservaAPI(id);
    dispatch({ type: types.DELETE_RESERVA_SUCCESS, payload: id });
    dispatch(getReservas()); // Refrescar lista
    return { success: true };
  } catch (error) {
    dispatch({ type: types.DELETE_RESERVA_FAILURE, payload: error.message || error });
    return { success: false, error: error.message || error };
  }
};
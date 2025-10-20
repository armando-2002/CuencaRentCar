import * as types from './types';
import {
  getReservasAPI,
  crearReservaAPI,
  actualizarReservaAPI,
  eliminarReservaAPI,
  getReservaPorIdAPI,
} from './restCalls';

// Crear reserva
export const crearReserva = (reserva) => async (dispatch) => {
  dispatch({ type: types.CREATE_RESERVA_REQUEST });
  const response = await crearReservaAPI(reserva);
  if (!response.Error) {
    dispatch({
      type: types.CREATE_RESERVA_SUCCESS,
      payload: response.Response.reserva,
    });
    dispatch(getReservas()); // refresca la lista
  } else {
    dispatch({ type: types.CREATE_RESERVA_FAILURE, payload: response.Error });
  }
};

// Editar reserva
export const editarReserva = (reserva) => async (dispatch) => {
  dispatch({ type: types.UPDATE_RESERVA_REQUEST });
  try {
    const id = reserva.IdReserva || reserva.id;
    const response = await actualizarReservaAPI(id, reserva);
    if (!response.Error) {
      dispatch({
        type: types.UPDATE_RESERVA_SUCCESS,
        payload: response.Response.reserva,
      });
      dispatch(getReservas()); // refresca la lista
    } else {
      dispatch({ type: types.UPDATE_RESERVA_FAILURE, payload: response.Error });
    }
  } catch (error) {
    dispatch({ type: types.UPDATE_RESERVA_FAILURE, payload: error });
  }
};

// Obtener todas las reservas
export const getReservas = () => async (dispatch) => {
  dispatch({ type: types.GET_RESERVAS_REQUEST });
  try {
    const response = await getReservasAPI();
    dispatch({ type: types.GET_RESERVAS_SUCCESS, payload: response.Response });
  } catch (error) {
    dispatch({ type: types.GET_RESERVAS_FAILURE, payload: error });
  }
};

// Obtener reserva por ID
export const getReservaPorId = (id) => async (dispatch) => {
  dispatch({ type: types.GET_RESERVAS_REQUEST });
  try {
    const response = await getReservaPorIdAPI(id);
    dispatch({
      type: types.GET_RESERVAS_SUCCESS,
      payload: [response.Response],
    });
  } catch (error) {
    dispatch({ type: types.GET_RESERVAS_FAILURE, payload: error });
  }
};

// Eliminar reserva
export const eliminarReserva = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_RESERVA_REQUEST });
  try {
    const response = await eliminarReservaAPI(id);
    if (!response.Error) {
      dispatch({ type: types.DELETE_RESERVA_SUCCESS, payload: id });
      dispatch(getReservas()); // refresca la lista después de eliminar
    } else {
      dispatch({ type: types.DELETE_RESERVA_FAILURE, payload: response.Error });
    }
  } catch (error) {
    dispatch({ type: types.DELETE_RESERVA_FAILURE, payload: error });
  }
};

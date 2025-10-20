import * as types from './types';

const initialState = {
  reservas: [],
  loading: false,
  error: null,
};

const reservaReducer = (state = initialState, action) => {
  switch (action.type) {
    // Obtener todas las reservas
    case types.GET_RESERVAS_REQUEST:
      return { ...state, loading: true, error: null };
    case types.GET_RESERVAS_SUCCESS:
      return { ...state, loading: false, reservas: action.payload, error: null };
    case types.GET_RESERVAS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // Crear reserva
    case types.CREATE_RESERVA_REQUEST:
      return { ...state, loading: true, error: null };
    case types.CREATE_RESERVA_SUCCESS:
      return { ...state, loading: false, reservas: [...state.reservas, action.payload], error: null };
    case types.CREATE_RESERVA_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // Actualizar reserva
    case types.UPDATE_RESERVA_REQUEST:
      return { ...state, loading: true, error: null };
    case types.UPDATE_RESERVA_SUCCESS:
      return {
        ...state,
        loading: false,
        reservas: state.reservas.map((r) =>
          r.IdReserva === action.payload.IdReserva ? action.payload : r
        ),
        error: null,
      };
    case types.UPDATE_RESERVA_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // Eliminar reserva
    case types.DELETE_RESERVA_REQUEST:
      return { ...state, loading: true, error: null };
    case types.DELETE_RESERVA_SUCCESS:
      return {
        ...state,
        loading: false,
        reservas: state.reservas.filter((r) => r.IdReserva !== action.payload),
        error: null,
      };
    case types.DELETE_RESERVA_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default reservaReducer;

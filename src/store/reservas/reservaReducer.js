import * as types from './types';

const initialState = {
  reservas: [],
  reservaActual: null,
  loading: false,
  error: null,
};

export default function reservasReducer(state = initialState, action) {
  switch (action.type) {
    // REQUEST - Activar loading
    case types.GET_RESERVAS_REQUEST:
    case types.GET_RESERVA_BY_ID_REQUEST:
    case types.CREATE_RESERVA_REQUEST:
    case types.UPDATE_RESERVA_REQUEST:
    case types.DELETE_RESERVA_REQUEST:
      return { ...state, loading: true, error: null };

    // SUCCESS - Obtener todas
    case types.GET_RESERVAS_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        reservas: action.payload,
        error: null 
      };

    // SUCCESS - Obtener por ID
    case types.GET_RESERVA_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        reservaActual: action.payload,
        error: null
      };

    // SUCCESS - Crear
    case types.CREATE_RESERVA_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        reservas: [...state.reservas, action.payload],
        error: null 
      };

    // SUCCESS - Actualizar
    case types.UPDATE_RESERVA_SUCCESS:
      return {
        ...state,
        loading: false,
        reservas: state.reservas.map(r => 
          r.IdReserva === action.payload.id 
            ? { ...r, ...action.payload.reserva } 
            : r
        ),
        error: null
      };

    // SUCCESS - Eliminar
    case types.DELETE_RESERVA_SUCCESS:
      return {
        ...state,
        loading: false,
        reservas: state.reservas.filter(r => r.IdReserva !== action.payload),
        error: null
      };

    // FAILURE - Manejar errores
    case types.GET_RESERVAS_FAILURE:
    case types.GET_RESERVA_BY_ID_FAILURE:
    case types.CREATE_RESERVA_FAILURE:
    case types.UPDATE_RESERVA_FAILURE:
    case types.DELETE_RESERVA_FAILURE:
      return { 
        ...state, 
        loading: false, 
        error: action.payload 
      };

    default:
      return state;
  }
}

import * as types from './types';

const initialState = {
  autos: [],
  autoActual: null,
  loading: false,
  error: null,
};

export default function autosReducer(state = initialState, action) {
  switch (action.type) {
    // ========== REQUEST - Activar loading ==========
    case types.GET_AUTOS_REQUEST:
    case types.GET_AUTO_BY_ID_REQUEST:
    case types.CREATE_AUTO_REQUEST:
    case types.UPDATE_AUTO_REQUEST:
    case types.DELETE_AUTO_REQUEST:
      return { 
        ...state, 
        loading: true, 
        error: null 
      };

    // ========== SUCCESS - Obtener todos ==========
    case types.GET_AUTOS_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        autos: action.payload,
        error: null 
      };

    // ========== SUCCESS - Obtener por ID ==========
    case types.GET_AUTO_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        autoActual: action.payload,
        error: null
      };

    // ========== SUCCESS - Crear ==========
    case types.CREATE_AUTO_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        autos: [...state.autos, action.payload],
        error: null 
      };

    // ========== SUCCESS - Actualizar ==========
    case types.UPDATE_AUTO_SUCCESS:
      return {
        ...state,
        loading: false,
        autos: state.autos.map(auto => 
          auto.IdAuto === action.payload.id 
            ? { ...auto, ...action.payload.auto } 
            : auto
        ),
        error: null
      };

    // ========== SUCCESS - Eliminar ==========
    case types.DELETE_AUTO_SUCCESS:
      return {
        ...state,
        loading: false,
        autos: state.autos.filter(auto => auto.IdAuto !== action.payload),
        error: null
      };

    // ========== FAILURE - Manejar errores ==========
    case types.GET_AUTOS_FAILURE:
    case types.GET_AUTO_BY_ID_FAILURE:
    case types.CREATE_AUTO_FAILURE:
    case types.UPDATE_AUTO_FAILURE:
    case types.DELETE_AUTO_FAILURE:
      return { 
        ...state, 
        loading: false, 
        error: action.payload 
      };

    default:
      return state;
  }
}
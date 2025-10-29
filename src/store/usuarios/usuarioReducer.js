// src/store/usuarios/reducer.js
import * as types from './types';

const initialState = {
  usuarios: [],
  loading: false,
  error: null,
  loggedInUser: null
};

export default function usuarioReducer(state = initialState, action) {
  switch (action.type) {
    case types.GET_USUARIOS_REQUEST:
    case types.CREATE_USUARIO_REQUEST:
    case types.UPDATE_USUARIO_REQUEST:
    case types.LOGIN_REQUEST:
    case types.DELETE_USUARIO_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };

    case types.GET_USUARIOS_SUCCESS:
      return {
        ...state,
        loading: false,
        usuarios: action.payload
      };

    case types.CREATE_USUARIO_SUCCESS:
      return {
        ...state,
        loading: false,
        usuarios: [...state.usuarios, action.payload]
      };

    case types.UPDATE_USUARIO_SUCCESS:
  return {
    ...state,
    loading: false,
    usuarios: state.usuarios.map(u =>
      u.IdUsuario === action.payload.IdUsuario 
        ? action.payload
        : u
    )
  };
  case types.DELETE_USUARIO_SUCCESS:
  return {
    ...state,
    loading: false,
    usuarios: state.usuarios.filter(u => u.IdUsuario !== action.payload)
  };

      case types.DELETE_USUARIO_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case types.LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        loggedInUser: action.payload
      };

    case types.GET_USUARIOS_FAILURE:
    case types.CREATE_USUARIO_FAILURE:
    case types.UPDATE_USUARIO_FAILURE:
    case types.LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
}

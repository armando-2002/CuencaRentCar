import * as types from './types';
import {
  getUsuariosAPI,
  crearUsuarioAPI,
  loginUsuarioAPI,eliminarUsuarioAPI,actualizarUsuarioAPI
} from './restCalls';

export const crearUsuario = (usuario) => async (dispatch) => {
  dispatch({ type: types.CREATE_USUARIO_REQUEST });
  const response = await crearUsuarioAPI(usuario);
  if (!response.Error) {
    dispatch({ type: types.CREATE_USUARIO_SUCCESS, payload: response.Response.usuario });
  } else {
    dispatch({ type: types.CREATE_USUARIO_FAILURE, payload: response.Error });
  }
};
// Editar usuario
export const editarUsuario = (usuario) => async (dispatch) => {
  dispatch({ type: types.UPDATE_USUARIO_REQUEST });
  try {
    const id = usuario.IdCliente || usuario.id;
    const response = await actualizarUsuarioAPI(id, usuario);
    if (!response.Error) {
      dispatch({ type: types.UPDATE_USUARIO_SUCCESS, payload: response.Response.usuario });
      dispatch(getUsuarios()); // refresca la lista
    } else {
      dispatch({ type: types.UPDATE_USUARIO_FAILURE, payload: response.Error });
    }
  } catch (error) {
    dispatch({ type: types.UPDATE_USUARIO_FAILURE, payload: error });
  }
};

export const loginUsuario = (loginData) => async (dispatch) => {
  dispatch({ type: types.LOGIN_REQUEST });
  const response = await loginUsuarioAPI(loginData);
  if (!response.Error) {
    dispatch({ type: types.LOGIN_SUCCESS, payload: response.Response.usuario });
  } else {
    dispatch({ type: types.LOGIN_FAILURE, payload: response.Error });
  }
};
export const getUsuarios = () => async (dispatch) => {
  dispatch({ type: types.GET_USUARIOS_REQUEST });
  try {
    const response = await getUsuariosAPI();
    dispatch({ type: types.GET_USUARIOS_SUCCESS, payload: response.Response });
  } catch (error) {
    dispatch({ type: types.GET_USUARIOS_FAILURE, payload: error });
  }
};

export const eliminarUsuario = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_USUARIO_REQUEST });
  try {
    await eliminarUsuarioAPI(id); // Llama a tu API DELETE /api/usuarios/:id
    dispatch({ type: types.DELETE_USUARIO_SUCCESS, payload: id });
    dispatch(getUsuarios()); // refresca la lista después de eliminar
  } catch (error) {
    dispatch({ type: types.DELETE_USUARIO_FAILURE, payload: error });
  }
};


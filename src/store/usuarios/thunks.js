import * as types from './types';
import { message } from 'antd';
import {
  getUsuariosAPI,
  crearUsuarioAPI,
  loginUsuarioAPI,eliminarUsuarioAPI,actualizarUsuarioAPI
} from './restCalls';

export const crearUsuario = (usuario) => async (dispatch) => {
  dispatch({ type: types.CREATE_USUARIO_REQUEST });
  try {
    const response = await crearUsuarioAPI(usuario);
    if (!response.Error) {
      // CAMBIA: response.usuario en lugar de response.Response.usuario
      dispatch({ type: types.CREATE_USUARIO_SUCCESS, payload: response.usuario });
    } else {
      dispatch({ type: types.CREATE_USUARIO_FAILURE, payload: response.Error });
    }
  } catch (error) {
    dispatch({ type: types.CREATE_USUARIO_FAILURE, payload: error });
  }
};
// Editar usuario
// export const editarUsuario = (usuario) => async (dispatch) => {
//   dispatch({ type: types.UPDATE_USUARIO_REQUEST });
//   try {
//     const id = usuario.IdUsuario;
//     const response = await actualizarUsuarioAPI(id, usuario);
//     if (!response.Error) {
//       // Para editar, el backend solo devuelve mensaje, no el usuario
//       // Necesitas obtener el usuario actualizado
//       dispatch(getUsuarios()); // Refresca la lista completa
//       // O si necesitas el payload, haz:
//       dispatch({ type: types.UPDATE_USUARIO_SUCCESS, payload: usuario });
//     } else {
//       dispatch({ type: types.UPDATE_USUARIO_FAILURE, payload: response.Error });
//     }
//   } catch (error) {
//     dispatch({ type: types.UPDATE_USUARIO_FAILURE, payload: error });
//   }
// };
export const editarUsuario = (usuario) => async (dispatch) => {
  dispatch({ type: types.UPDATE_USUARIO_REQUEST });
  try {
    const id = usuario.IdUsuario;
    const response = await actualizarUsuarioAPI(id, usuario);
    if (!response.Error) {
      dispatch({ type: types.UPDATE_USUARIO_SUCCESS, payload: usuario });
      dispatch(getUsuarios());
      message.success('Usuario actualizado correctamente'); // ← Aquí
    } else {
      dispatch({ type: types.UPDATE_USUARIO_FAILURE, payload: response.Error });
      message.error('Error al actualizar el usuario');
    }
  } catch (error) {
    dispatch({ type: types.UPDATE_USUARIO_FAILURE, payload: error });
    message.error('Error al actualizar el usuario');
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

// export const eliminarUsuario = (id) => async (dispatch) => {
//   dispatch({ type: types.DELETE_USUARIO_REQUEST });
//   try {
//     await eliminarUsuarioAPI(id); // Llama a tu API DELETE /api/usuarios/:id
//     dispatch({ type: types.DELETE_USUARIO_SUCCESS, payload: id });
//     dispatch(getUsuarios()); // refresca la lista después de eliminar
//   } catch (error) {
//     dispatch({ type: types.DELETE_USUARIO_FAILURE, payload: error });
//   }
// };
export const eliminarUsuario = (id) => async (dispatch) => {
  dispatch({ type: types.DELETE_USUARIO_REQUEST });
  try {
    console.log('Eliminando usuario ID:', id);
    const response = await eliminarUsuarioAPI(id);
    console.log('Respuesta eliminar:', response);
    
    if (!response.Error) {
      dispatch({ type: types.DELETE_USUARIO_SUCCESS, payload: id });
      dispatch(getUsuarios()); // refresca la lista
      message.success('Usuario eliminado correctamente');
    } else {
      dispatch({ type: types.DELETE_USUARIO_FAILURE, payload: response.Error });
      message.error('Error al eliminar el usuario');
    }
  } catch (error) {
    console.error('Error al eliminar:', error);
    dispatch({ type: types.DELETE_USUARIO_FAILURE, payload: error });
    message.error('Error al eliminar el usuario');
  }
};


import HttpMethod from '../../services/httpMethods';
import { makeRequest } from '../../services/restcall';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

// CRUD Usuarios
export async function getUsuariosAPI() {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/usuarios`, {});
}

export async function getUsuarioPorIdAPI(id) {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/usuarios/${id}`, {});
}

export async function crearUsuarioAPI(usuario) {
  return await makeRequest(HttpMethod.POST, `${API_BASE_URL}/usuarios`, usuario);
}

export async function actualizarUsuarioAPI(id, usuario) {
  return await makeRequest(HttpMethod.PUT, `${API_BASE_URL}/usuarios/${id}`, usuario);
}

export async function eliminarUsuarioAPI(id) {
  return await makeRequest(HttpMethod.DELETE, `${API_BASE_URL}/usuarios/${id}`, {});
}

// Login
export async function loginUsuarioAPI(loginData) {
  return await makeRequest(HttpMethod.POST, `${API_BASE_URL}/usuarios/login`, loginData);
}

// Validaciones
export async function validarCedulaAPI(cedula) {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/usuarios/validar-cedula/${cedula}`, {});
}

export async function validarEmailAPI(email) {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/usuarios/validar-email/${email}`, {});
}
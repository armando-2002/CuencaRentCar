import HttpMethod from '../../services/httpMethods';
import { makeRequest } from '../../services/restcall';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

// Obtener todos los autos
export async function getAutosAPI() {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/autos`, {});
}

// Obtener auto por ID
export async function getAutoPorIdAPI(id) {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/autos/${id}`, {});
}

// Crear nuevo auto
export async function crearAutoAPI(auto) {
  return await makeRequest(HttpMethod.POST, `${API_BASE_URL}/autos`, auto);
}

// Actualizar auto existente
export async function actualizarAutoAPI(id, auto) {
  return await makeRequest(HttpMethod.PUT, `${API_BASE_URL}/autos/${id}`, auto);
}

// Eliminar auto
export async function eliminarAutoAPI(id) {
  return await makeRequest(HttpMethod.DELETE, `${API_BASE_URL}/autos/${id}`, {});
}
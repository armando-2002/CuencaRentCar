import HttpMethod from '../../services/httpMethods';
import { makeRequest } from '../../services/restcall';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

// CRUD Reservas
export async function getReservasAPI() {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/reservas`, {});
}

export async function getReservaPorIdAPI(id) {
  return await makeRequest(HttpMethod.GET, `${API_BASE_URL}/reservas/${id}`, {});
}

export async function crearReservaAPI(reserva) {
  return await makeRequest(HttpMethod.POST, `${API_BASE_URL}/reservas`, reserva);
}

export async function actualizarReservaAPI(id, reserva) {
  return await makeRequest(HttpMethod.PUT, `${API_BASE_URL}/reservas/${id}`, reserva);
}

export async function eliminarReservaAPI(id) {
  return await makeRequest(HttpMethod.DELETE, `${API_BASE_URL}/reservas/${id}`, {});
}

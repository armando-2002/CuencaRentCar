// src/services/auth.js
import { makeRequest } from './restCalls';
import HttpMethod from './httpMethods';

const LOGIN_URL = `${process.env.REACT_APP_API_BASE_URL}/login`;
const LOGOUT_URL = `${process.env.REACT_APP_API_BASE_URL}/logout`;

export async function login(credentials) {
  // credentials = { username, password }
  return await makeRequest(HttpMethod.POST, LOGIN_URL, credentials);
}

export async function logout() {
  return await makeRequest(HttpMethod.POST, LOGOUT_URL);
}

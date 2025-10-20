// src/services/restCalls.js
import HttpMethod from './httpMethods';
import axios from 'axios';

export async function makeRequest(method, url, data = {}) {
  let response;
  try {
    switch (method) {
      case HttpMethod.GET:
        response = await axios.get(url, { params: data }); // GET usa params
        break;
      case HttpMethod.POST:
        response = await axios.post(url, data);
        break;
      case HttpMethod.PUT:
        response = await axios.put(url, data);
        break;
      case HttpMethod.DELETE:
        response = await axios.delete(url, { data }); // DELETE usa data
        break;
      default:
        throw new Error('Invalid Method');
    }

    return {
      StatusCode: response.status,
      Response: response.data,
      Error: null,
    };
  } catch (error) {
    return {
      StatusCode: error?.response?.status || 500,
      Response: null,
      Error: error?.response?.data || error.message,
    };
  }
}

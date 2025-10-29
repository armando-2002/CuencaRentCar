export default class BaseService {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  /**
   * POST genérico
   */
  async post(endpoint, body, headers = { "Content-Type": "application/json" }) {
    return this._fetchWithBody("POST", endpoint, body, headers);
  }

  /**
   * PUT genérico
   */
  async put(endpoint, body, headers = { "Content-Type": "application/json" }) {
    return this._fetchWithBody("PUT", endpoint, body, headers);
  }

  /**
   * DELETE genérico
   */
  async delete(endpoint, headers = { "Content-Type": "application/json" }) {
    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "DELETE",
        headers,
      });
      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error("Error en DELETE:", err);
      throw err;
    }
  }

  /**
   * GET genérico
   */
  async get(endpoint, headers = { "Content-Type": "application/json" }) {
    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, { method: "GET", headers });
      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error("Error en GET:", err);
      throw err;
    }
  }

  /**
   * POST SOAP genérico
   */
  async postSOAP(endpoint, soapBody, soapAction) {
    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "text/xml",
          "SOAPAction": soapAction,
        },
        body: soapBody,
      });

      if (!res.ok) throw new Error(`HTTP Error SOAP: ${res.status}`);
      return await res.text(); // SOAP siempre devuelve texto XML
    } catch (err) {
      console.error("Error en POST SOAP:", err);
      throw err;
    }
  }

  /**
   * Método interno para POST/PUT con body
   */
  async _fetchWithBody(method, endpoint, body, headers) {
    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, {
        method,
        headers,
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error(`Error en ${method}:`, err);
      throw err;
    }
  }
}

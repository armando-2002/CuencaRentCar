// services/carritoService.js
import BaseService from './soapService';
import { parseXMLToArray } from '../utils/xmlParser';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';

export default class CarritoService extends BaseService {
  constructor() {
    super(PROXY_URL);
  }

  async obtenerCarritoPorUsuario(idUsuario) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerCarritos xmlns="http://arriendoautos.com/gestion" />
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '', 
      soapBody, 
      'http://arriendoautos.com/gestion/ObtenerCarritos'
    );

    // Parseamos todos los carritos
    const carritos = parseXMLToArray(responseXML, 'ObtenerCarritosResult', [
      'IdCarrito',
      'IdUsuario'
    ]);

    // Filtramos por el IdUsuario específico
    const carritoUsuario = carritos.find(
      c => parseInt(c.IdUsuario) === parseInt(idUsuario)
    );

    return carritoUsuario || null;
  }
}
import BaseService from './soapService';
import { parseXMLToArray } from '../utils/xmlParser';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';

export default class CarritoDetalleService extends BaseService {
  constructor() {
    super(PROXY_URL);
  }
  
  async AgregarAlCarrito(idCarrito, idVehiculo, cantidad, subtotal) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <AgregarAlCarrito xmlns="http://arriendoautos.com/gestion">
            <idCarrito>${idCarrito}</idCarrito>
            <idVehiculo>${idVehiculo}</idVehiculo>
            <cantidad>${cantidad}</cantidad>
            <Subtotal>${subtotal}</Subtotal>
          </AgregarAlCarrito>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/AgregarAlCarrito'
    );

    const resultMatch = responseXML.match(/<AgregarAlCarritoResult>(.*?)<\/AgregarAlCarritoResult>/);
    return resultMatch ? resultMatch[1] === 'true' : false;
  }

  async ObtenerDetalleCarritos() {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerDetalleCarritos xmlns="http://arriendoautos.com/gestion" />
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerDetalleCarritos'
    );

    return parseXMLToArray(responseXML, 'DTO_DetalleCarrito', [
      'IdDetalleCarrito',
      'IdCarrito',
      'IdVehiculo',
      'Cantidad',
      'Subtotal'
    ]);
  }
}
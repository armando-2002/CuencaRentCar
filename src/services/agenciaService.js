import BaseService from './soapService';
import { parseXMLToArray } from '../utils/xmlParser';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';

export default class AgenciasService extends BaseService {
  constructor() {
    super(PROXY_URL);
  }
  async ObtenerAgencias() {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerAgencias xmlns="http://arriendoautos.com/gestion" />
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerAgencias'
    );
    return parseXMLToArray(responseXML, 'DTO_Agencia', [
      'IdAgencia',
      'Nombre',
      'Ciudad',
      'Direccion',
      'Telefono'
    ]);
  }
}
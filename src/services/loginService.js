
import BaseService from './soapService';
import {parseXMLToArray} from '../utils/xmlParser';
const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';


export default class LoginService extends BaseService {
  constructor() {
    super(PROXY_URL); 
  }
  async Login(email, password) {
  const soapBody = `
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                   xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                   xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <Login xmlns="http://arriendoautos.com/gestion">
          <email>${email}</email>
          <password>${password}</password>
        </Login>
      </soap:Body>
    </soap:Envelope>
  `;

  const responseXML = await this.postSOAP('', soapBody, 'http://arriendoautos.com/gestion/Login');

  // Parseamos el LoginResult usando la utilidad
  const usuarios = parseXMLToArray(responseXML, 'LoginResult', [
    'IdUsuario',
    'Nombres',
    'Apellidos',
    'Email',
    'Telefono',
    'Direccion',
    'IdRol',
    'Estado',
    'FechaRegistro',
    'Password'
  ]);

  // Retornamos el primer usuario (si existe)
  return usuarios.length > 0 ? usuarios[0] : null;
}

}

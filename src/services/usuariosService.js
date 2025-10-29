// usuariosService.js
import BaseService from './soapService';
import {parseXMLToArray} from '../utils/xmlParser';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';

export default class UsuariosService extends BaseService {
  constructor() {
    super(PROXY_URL);
  }

  // Obtener todos los usuarios
  async ObtenerUsuarios() {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerUsuarios xmlns="http://arriendoautos.com/gestion" />
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP('', soapBody, 'http://arriendoautos.com/gestion/ObtenerUsuarios');

    // Usamos la utilidad para parsear los DTO_Usuario
    return parseXMLToArray(responseXML, 'DTO_Usuario', [
      'IdUsuario',
      'Nombres',
      'Apellidos',
      'Email',
      'Telefono',
      'Direccion',
      'IdRol',
      'Estado',
      'FechaRegistro'
    ]);
  }

  async ObtenerUsuarioPorId(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerUsuarioPorId xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </ObtenerUsuarioPorId>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP('', soapBody, 'http://arriendoautos.com/gestion/ObtenerUsuarioPorId');
    const usuarios = parseXMLToArray(responseXML, 'DTO_Usuario', [
      'IdUsuario',
      'Nombres',
      'Apellidos',
      'Email',
      'Telefono',
      'Direccion',
      'IdRol',
      'Estado',
       'Password'
    ]);

    return usuarios.length > 0 ? usuarios[0] : null;
  }

  async CrearUsuario(usuario) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CrearUsuario xmlns="http://arriendoautos.com/gestion">
            <dto>
              <Nombres>${usuario.Nombres}</Nombres>
              <Apellidos>${usuario.Apellidos}</Apellidos>
              <Email>${usuario.Email}</Email>
              <Telefono>${usuario.Telefono}</Telefono>
              <Direccion>${usuario.Direccion}</Direccion>
              <IdRol>${usuario.IdRol}</IdRol>
              <Estado>${usuario.Estado}</Estado>
              <Password>${usuario.Password}</Password>
            </dto>
          </CrearUsuario>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP('', soapBody, 'http://arriendoautos.com/gestion/CrearUsuario');
    return responseXML;
  }

async ActualizarUsuario(usuario) {
  const soapBody = `
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                   xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                   xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <ActualizarUsuario xmlns="http://arriendoautos.com/gestion">
          <dto>
            <IdUsuario>${usuario.IdUsuario}</IdUsuario>
            <Nombres>${usuario.Nombres}</Nombres>
            <Apellidos>${usuario.Apellidos}</Apellidos>
            <Email>${usuario.Email}</Email>
            <Telefono>${usuario.Telefono}</Telefono>
            <Direccion>${usuario.Direccion}</Direccion>
            <IdRol>${usuario.IdRol}</IdRol>
            <Estado>${usuario.Estado}</Estado>
            <Password>${usuario.Password}</Password>
          </dto>
        </ActualizarUsuario>
      </soap:Body>
    </soap:Envelope>
  `;

  const responseXML = await this.postSOAP(
    '',
    soapBody,
    'http://arriendoautos.com/gestion/ActualizarUsuario'
  );
  return responseXML;
}


  // Desactivar usuario
  async EliminarUsuario(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <DesactivarUsuario xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </DesactivarUsuario>
        </soap:Body>
      </soap:Envelope>
    `;

     const responseXML = await this.postSOAP('', soapBody, 'http://arriendoautos.com/gestion/DesactivarUsuario');
  console.log("Respuesta XML de DesactivarUsuario:", responseXML);
  return responseXML;
  }
}

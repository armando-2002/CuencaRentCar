import BaseService from './soapService';
import { parseXMLToArray } from '../utils/xmlParser';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';

export default class FacturasService extends BaseService {
  constructor() {
    super(PROXY_URL);
  }

  // Obtener todas las facturas
  async ObtenerFacturas() {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerFacturas xmlns="http://arriendoautos.com/gestion" />
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerFacturas'
    );

    // Usamos el parser para convertir los DTO_Factura a objetos JS
    return parseXMLToArray(responseXML, 'DTO_Factura', [
      'IdFactura',
      'IdUsuario',
      'Fecha',
      'Total',
      'IVA',
      'Neto',
      'Estado'
    ]);
  }

  // Obtener factura por ID
  async ObtenerFacturaPorId(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerFacturaPorId xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </ObtenerFacturaPorId>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerFacturaPorId'
    );

    // Parsear la respuesta individual
    const facturas = parseXMLToArray(responseXML, 'DTO_Factura', [
      'IdFactura',
      'IdUsuario',
      'Fecha',
      'Total',
      'IVA',
      'Neto',
      'Estado'
    ]);

    return facturas.length > 0 ? facturas[0] : null;
  }

  // Crear una nueva factura
  async CrearFactura(factura) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CrearFactura xmlns="http://arriendoautos.com/gestion">
            <dto>
              <IdFactura>${factura.IdFactura || 0}</IdFactura>
              <IdUsuario>${factura.IdUsuario}</IdUsuario>
              <Fecha>${factura.Fecha || new Date().toISOString()}</Fecha>
              <Total>${factura.Total}</Total>
              <IVA>${factura.IVA || 0}</IVA>
              <Neto>${factura.Neto || factura.Total}</Neto>
              <Estado>${factura.Estado || 'Pendiente'}</Estado>
            </dto>
          </CrearFactura>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/CrearFactura'
    );

    // Extraer el resultado booleano
    const resultMatch = responseXML.match(/<CrearFacturaResult>(.*?)<\/CrearFacturaResult>/);
    return resultMatch ? resultMatch[1] === 'true' : false;
  }

  // Actualizar una factura existente
  async ActualizarFactura(factura) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ActualizarFactura xmlns="http://arriendoautos.com/gestion">
            <dto>
              <IdFactura>${factura.IdFactura}</IdFactura>
              <IdUsuario>${factura.IdUsuario}</IdUsuario>
              <Fecha>${factura.Fecha}</Fecha>
              <Total>${factura.Total}</Total>
              <IVA>${factura.IVA}</IVA>
              <Neto>${factura.Neto}</Neto>
              <Estado>${factura.Estado}</Estado>
            </dto>
          </ActualizarFactura>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ActualizarFactura'
    );

    // Extraer el resultado booleano
    const resultMatch = responseXML.match(/<ActualizarFacturaResult>(.*?)<\/ActualizarFacturaResult>/);
    return resultMatch ? resultMatch[1] === 'true' : false;
  }

  // Eliminar una factura
  async EliminarFactura(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <EliminarFactura xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </EliminarFactura>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/EliminarFactura'
    );

    // Extraer el resultado booleano
    const resultMatch = responseXML.match(/<EliminarFacturaResult>(.*?)<\/EliminarFacturaResult>/);
    return resultMatch ? resultMatch[1] === 'true' : false;
  }

  // Métodos adicionales

  // Obtener facturas por usuario
  async ObtenerFacturasPorUsuario(idUsuario) {
    const todasLasFacturas = await this.ObtenerFacturas();
    return todasLasFacturas.filter(factura => factura.IdUsuario === idUsuario);
  }

  // Obtener facturas por estado
  async ObtenerFacturasPorEstado(estado) {
    const todasLasFacturas = await this.ObtenerFacturas();
    return todasLasFacturas.filter(factura => factura.Estado === estado);
  }
}
// pagosService.js
import BaseService from './soapService';
import { parseXMLToArray } from '../utils/xmlParser';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';

export default class PagosService extends BaseService {
  constructor() {
    super(PROXY_URL);
  }

  // Crear un nuevo pago
  async CrearPago(pago) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CrearPago xmlns="http://arriendoautos.com/gestion">
            <dto>
              <IdPago>${pago.IdPago || 0}</IdPago>
              <IdFactura>${pago.IdFactura}</IdFactura>
              <Metodo>${pago.Metodo}</Metodo>
              <Referencia>${pago.Referencia || ''}</Referencia>
              <Monto>${pago.Monto}</Monto>
              <Estado>${pago.Estado || 'Pendiente'}</Estado>
              <FechaPago>${pago.FechaPago || new Date().toISOString()}</FechaPago>
            </dto>
          </CrearPago>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/CrearPago'
    );

    // Extraer el resultado booleano
    const resultMatch = responseXML.match(/<CrearPagoResult>(.*?)<\/CrearPagoResult>/);
    return resultMatch ? resultMatch[1] === 'true' : false;
  }

  // Actualizar un pago existente
  async ActualizarPago(pago) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ActualizarPago xmlns="http://arriendoautos.com/gestion">
            <dto>
              <IdPago>${pago.IdPago}</IdPago>
              <IdFactura>${pago.IdFactura}</IdFactura>
              <Metodo>${pago.Metodo}</Metodo>
              <Referencia>${pago.Referencia || ''}</Referencia>
              <Monto>${pago.Monto}</Monto>
              <Estado>${pago.Estado || 'Pendiente'}</Estado>
              <FechaPago>${pago.FechaPago || new Date().toISOString()}</FechaPago>
            </dto>
          </ActualizarPago>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ActualizarPago'
    );

    // Extraer el resultado booleano
    const resultMatch = responseXML.match(/<ActualizarPagoResult>(.*?)<\/ActualizarPagoResult>/);
    return resultMatch ? resultMatch[1] === 'true' : false;
  }

  // Eliminar un pago
  async EliminarPago(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <EliminarPago xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </EliminarPago>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/EliminarPago'
    );

    // Extraer el resultado booleano
    const resultMatch = responseXML.match(/<EliminarPagoResult>(.*?)<\/EliminarPagoResult>/);
    return resultMatch ? resultMatch[1] === 'true' : false;
  }

  // Obtener pago por ID
  async ObtenerPagoPorId(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerPagoPorId xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </ObtenerPagoPorId>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerPagoPorId'
    );

    // Parsear la respuesta individual
    const pagos = parseXMLToArray(responseXML, 'DTO_Pago', [
      'IdPago',
      'IdFactura',
      'Metodo',
      'Referencia',
      'Monto',
      'Estado',
      'FechaPago'
    ]);

    return pagos.length > 0 ? pagos[0] : null;
  }

  // Obtener todos los pagos (si el servicio está disponible)
  async ObtenerPagos() {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerPagos xmlns="http://arriendoautos.com/gestion" />
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerPagos'
    );

    // Usamos el parser para convertir los DTO_Pago a objetos JS
    return parseXMLToArray(responseXML, 'DTO_Pago', [
      'IdPago',
      'IdFactura',
      'Metodo',
      'Referencia',
      'Monto',
      'Estado',
      'FechaPago'
    ]);
  }

  // Método adicional: Obtener pagos por factura
  async ObtenerPagosPorFactura(idFactura) {
    const todosLosPagos = await this.ObtenerPagos();
    return todosLosPagos.filter(pago => pago.IdFactura === idFactura);
  }

  // Método adicional: Obtener pagos por estado
  async ObtenerPagosPorEstado(estado) {
    const todosLosPagos = await this.ObtenerPagos();
    return todosLosPagos.filter(pago => pago.Estado === estado);
  }
}
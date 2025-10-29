// reservasService.js
import BaseService from './soapService';
import { parseXMLToArray } from '../utils/xmlParser';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || 'http://localhost:3001/proxy';

export default class ReservasService extends BaseService {
  constructor() {
    super(PROXY_URL);
  }

  // Obtener todas las reservas
  async ObtenerReservas() {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerReservas xmlns="http://arriendoautos.com/gestion" />
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerReservas'
    );

    // Convertimos el resultado XML en un arreglo de objetos
    return parseXMLToArray(responseXML, 'DTO_Reserva', [
      'IdReserva',
      'IdUsuario',
      'IdVehiculo',
      'IdHotel',
      'PickupOffice',
      'DropoffOffice',
      'PickupAt',
      'DropoffAt',
      'DriverAge',
      'Estado',
      'Total'
    ]);
  }

  // Obtener reserva por Id
  async ObtenerReservaPorId(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ObtenerReservaPorId xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </ObtenerReservaPorId>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ObtenerReservaPorId'
    );

    const reservas = parseXMLToArray(responseXML, 'ObtenerReservaPorIdResult', [
      'IdReserva',
      'IdUsuario',
      'IdVehiculo',
      'IdHotel',
      'PickupOffice',
      'DropoffOffice',
      'PickupAt',
      'DropoffAt',
      'DriverAge',
      'Estado',
      'Total'
    ]);

    return reservas.length > 0 ? reservas[0] : null;
  }

  // Crear nueva reserva
  async CrearReserva(reserva) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <CrearReserva xmlns="http://arriendoautos.com/gestion">
            <dto>
              <IdReserva>${reserva.IdReserva || 0}</IdReserva>
              <IdUsuario>${reserva.IdUsuario}</IdUsuario>
              <IdVehiculo>${reserva.IdVehiculo}</IdVehiculo>
              <IdHotel>${reserva.IdHotel}</IdHotel>
              <PickupOffice>${reserva.PickupOffice}</PickupOffice>
              <DropoffOffice>${reserva.DropoffOffice}</DropoffOffice>
              <PickupAt>${reserva.PickupAt}</PickupAt>
              <DropoffAt>${reserva.DropoffAt}</DropoffAt>
              <DriverAge>${reserva.DriverAge}</DriverAge>
              <Estado>${reserva.Estado}</Estado>
              <Total>${reserva.Total}</Total>
            </dto>
          </CrearReserva>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/CrearReserva'
    );

    return responseXML;
  }

  // Actualizar reserva existente
  async ActualizarReserva(reserva) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <ActualizarReserva xmlns="http://arriendoautos.com/gestion">
            <dto>
              <IdReserva>${reserva.IdReserva}</IdReserva>
              <IdUsuario>${reserva.IdUsuario}</IdUsuario>
              <IdVehiculo>${reserva.IdVehiculo}</IdVehiculo>
              <IdHotel>${reserva.IdHotel}</IdHotel>
              <PickupOffice>${reserva.PickupOffice}</PickupOffice>
              <DropoffOffice>${reserva.DropoffOffice}</DropoffOffice>
              <PickupAt>${reserva.PickupAt}</PickupAt>
              <DropoffAt>${reserva.DropoffAt}</DropoffAt>
              <DriverAge>${reserva.DriverAge}</DriverAge>
              <Estado>${reserva.Estado}</Estado>
              <Total>${reserva.Total}</Total>
            </dto>
          </ActualizarReserva>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/ActualizarReserva'
    );

    return responseXML;
  }

  // Eliminar reserva (por ID)
  async EliminarReserva(id) {
    const soapBody = `
      <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                     xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
        <soap:Body>
          <EliminarReserva xmlns="http://arriendoautos.com/gestion">
            <id>${id}</id>
          </EliminarReserva>
        </soap:Body>
      </soap:Envelope>
    `;

    const responseXML = await this.postSOAP(
      '',
      soapBody,
      'http://arriendoautos.com/gestion/EliminarReserva'
    );

    console.log("Respuesta XML de EliminarReserva:", responseXML);
    return responseXML;
  }
}

import BaseService from './soapService';

const PROXY_URL = process.env.REACT_APP_PROXY_URL || "http://localhost:3001/proxy";

export default class AutosService extends BaseService {
  constructor() {
    super(PROXY_URL); 
  }

  async obtenerVehiculos() {
    const soapBody = `
      <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                        xmlns:ges="http://arriendoautos.com/gestion">
         <soapenv:Header/>
         <soapenv:Body>
            <ges:ObtenerVehiculos/>
         </soapenv:Body>
      </soapenv:Envelope>
    `;

    const responseXML = await this.postSOAP(
      "",
      soapBody,
      "http://arriendoautos.com/gestion/ObtenerVehiculos"
    );

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(responseXML, "text/xml");

    const vehiculos = Array.from(xmlDoc.getElementsByTagName("DTO_Vehiculo")).map(v => ({
      IdVehiculo: v.getElementsByTagName("IdVehiculo")[0]?.textContent || "",
      IdAgencia: v.getElementsByTagName("IdAgencia")[0]?.textContent || "",
      Marca: v.getElementsByTagName("Marca")[0]?.textContent || "",
      Modelo: v.getElementsByTagName("Modelo")[0]?.textContent || "",
      Categoria: v.getElementsByTagName("Categoria")[0]?.textContent || "",
      Transmision: v.getElementsByTagName("Transmision")[0]?.textContent || "",
      PrecioDia: v.getElementsByTagName("PrecioDia")[0]?.textContent || "",
      Estado: v.getElementsByTagName("Estado")[0]?.textContent || ""
    }));

    return vehiculos;
  }
    async obtenerVehiculoPorId(id) {
    const soapBody = `
      <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                        xmlns:ges="http://arriendoautos.com/gestion">
         <soapenv:Header/>
         <soapenv:Body>
            <ges:ObtenerVehiculoPorId>
              <ges:id>${id}</ges:id>
            </ges:ObtenerVehiculoPorId>
         </soapenv:Body>
      </soapenv:Envelope>
    `;

    const responseXML = await this.postSOAP(
      "",
      soapBody,
      "http://arriendoautos.com/gestion/ObtenerVehiculoPorId"
    );

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(responseXML, "text/xml");

    const vehiculoElement = xmlDoc.getElementsByTagName("ObtenerVehiculoPorIdResult")[0];
    
    if (!vehiculoElement) {
      throw new Error("Vehículo no encontrado");
    }

    return {
      IdVehiculo: vehiculoElement.getElementsByTagName("IdVehiculo")[0]?.textContent || "",
      IdAgencia: vehiculoElement.getElementsByTagName("IdAgencia")[0]?.textContent || "",
      Marca: vehiculoElement.getElementsByTagName("Marca")[0]?.textContent || "",
      Modelo: vehiculoElement.getElementsByTagName("Modelo")[0]?.textContent || "",
      Categoria: vehiculoElement.getElementsByTagName("Categoria")[0]?.textContent || "",
      Transmision: vehiculoElement.getElementsByTagName("Transmision")[0]?.textContent || "",
      PrecioDia: vehiculoElement.getElementsByTagName("PrecioDia")[0]?.textContent || "",
      Estado: vehiculoElement.getElementsByTagName("Estado")[0]?.textContent || ""
    };
  }
  async crearVehiculo(vehiculo) {
  const soapBody = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                      xmlns:ges="http://arriendoautos.com/gestion">
       <soapenv:Header/>
       <soapenv:Body>
          <ges:CrearVehiculo>
            <ges:dto>
              <ges:IdVehiculo>0</ges:IdVehiculo>
              <ges:IdAgencia>${vehiculo.IdAgencia}</ges:IdAgencia>
              <ges:Marca>${vehiculo.Marca}</ges:Marca>
              <ges:Modelo>${vehiculo.Modelo}</ges:Modelo>
              <ges:Categoria>${vehiculo.Categoria}</ges:Categoria>
              <ges:Transmision>${vehiculo.Transmision}</ges:Transmision>
              <ges:PrecioDia>${vehiculo.PrecioDia}</ges:PrecioDia>
              <ges:Estado>${vehiculo.Estado}</ges:Estado>
            </ges:dto>
          </ges:CrearVehiculo>
       </soapenv:Body>
    </soapenv:Envelope>
  `;

  const responseXML = await this.postSOAP(
    "",
    soapBody,
    "http://arriendoautos.com/gestion/CrearVehiculo"
  );

  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(responseXML, "text/xml");

  const resultElement = xmlDoc.getElementsByTagName("CrearVehiculoResult")[0];
  return resultElement?.textContent === "true";
}

  // async crearVehiculo(vehiculo) {
  //   const soapBody = `
  //     <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
  //                       xmlns:ges="http://arriendoautos.com/gestion">
  //        <soapenv:Header/>
  //        <soapenv:Body>
  //           <ges:CrearVehiculo>
  //             <ges:dto>
  //               // <ges:IdVehiculo>${vehiculo.IdVehiculo}</ges:IdVehiculo>
  //               <ges:IdAgencia>${vehiculo.IdAgencia}</ges:IdAgencia>
  //               <ges:Marca>${vehiculo.Marca}</ges:Marca>
  //               <ges:Modelo>${vehiculo.Modelo}</ges:Modelo>
  //               <ges:Categoria>${vehiculo.Categoria}</ges:Categoria>
  //               <ges:Transmision>${vehiculo.Transmision}</ges:Transmision>
  //               <ges:PrecioDia>${vehiculo.PrecioDia}</ges:PrecioDia>
  //               <ges:Estado>${vehiculo.Estado}</ges:Estado>
  //             </ges:dto>
  //           </ges:CrearVehiculo>
  //        </soapenv:Body>
  //     </soapenv:Envelope>
  //   `;

  //   const responseXML = await this.postSOAP(
  //     "",
  //     soapBody,
  //     "http://arriendoautos.com/gestion/CrearVehiculo"
  //   );

  //   const parser = new DOMParser();
  //   const xmlDoc = parser.parseFromString(responseXML, "text/xml");

  //   const resultElement = xmlDoc.getElementsByTagName("CrearVehiculoResult")[0];
  //   return resultElement?.textContent === "true";
  // }

  async actualizarVehiculo(vehiculo) {
    const soapBody = `
      <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                        xmlns:ges="http://arriendoautos.com/gestion">
         <soapenv:Header/>
         <soapenv:Body>
            <ges:ActualizarVehiculo>
              <ges:dto>
                <ges:IdVehiculo>${vehiculo.IdVehiculo}</ges:IdVehiculo>
                <ges:IdAgencia>${vehiculo.IdAgencia}</ges:IdAgencia>
                <ges:Marca>${vehiculo.Marca}</ges:Marca>
                <ges:Modelo>${vehiculo.Modelo}</ges:Modelo>
                <ges:Categoria>${vehiculo.Categoria}</ges:Categoria>
                <ges:Transmision>${vehiculo.Transmision}</ges:Transmision>
                <ges:PrecioDia>${vehiculo.PrecioDia}</ges:PrecioDia>
                <ges:Estado>${vehiculo.Estado}</ges:Estado>
              </ges:dto>
            </ges:ActualizarVehiculo>
         </soapenv:Body>
      </soapenv:Envelope>
    `;

    const responseXML = await this.postSOAP(
      "",
      soapBody,
      "http://arriendoautos.com/gestion/ActualizarVehiculo"
    );

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(responseXML, "text/xml");

    const resultElement = xmlDoc.getElementsByTagName("ActualizarVehiculoResult")[0];
    return resultElement?.textContent === "true";
  }

  async eliminarVehiculo(id) {
    const soapBody = `
      <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                        xmlns:ges="http://arriendoautos.com/gestion">
         <soapenv:Header/>
         <soapenv:Body>
            <ges:EliminarVehiculo>
              <ges:id>${id}</ges:id>
            </ges:EliminarVehiculo>
         </soapenv:Body>
      </soapenv:Envelope>
    `;

    const responseXML = await this.postSOAP(
      "",
      soapBody,
      "http://arriendoautos.com/gestion/EliminarVehiculo"
    );

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(responseXML, "text/xml");

    const resultElement = xmlDoc.getElementsByTagName("EliminarVehiculoResult")[0];
    return resultElement?.textContent === "true";
  }
}


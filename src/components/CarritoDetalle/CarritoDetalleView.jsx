import React, { useEffect, useState } from 'react';
import { Table, Card, Typography, message, Spin, Button, Empty, Modal, Form, Input, DatePicker } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import moment from 'moment';
import CarritoDetalleService from '../../services/carritoDetalleService';
import AutosService from '../../services/autosService';
import ReservasService from '../../services/reservasService';

const { Title } = Typography;

const CarritoDetalleView = ({ usuario }) => {
  const [detalles, setDetalles] = useState([]);
  const [vehiculos, setVehiculos] = useState({});
  const [reservas, setReservas] = useState([]);  
  const [loading, setLoading] = useState(false);
  const [reservaVisible, setReservaVisible] = useState(false);
  const [vehiculoSeleccionado, setVehiculoSeleccionado] = useState(null);
  const [fechaRecogida, setFechaRecogida] = useState(null);
  const [form] = Form.useForm();

  const carritoService = new CarritoDetalleService();
  const autosService = new AutosService();
  const reservasService = new ReservasService();

  useEffect(() => {
    cargarCarrito();
  }, [usuario]);

  const cargarCarrito = async () => {
    if (!usuario || !usuario.carritoId) {
      message.warning('No se encontró un carrito para este usuario.');
      return;
    }

    try {
      setLoading(true);
      
      const [responseCarrito, responseVehiculos, todasReservas] = await Promise.all([
        carritoService.ObtenerDetalleCarritos(),
        autosService.obtenerVehiculos(),
        reservasService.ObtenerReservas()
      ]);

      const carritoUsuario = responseCarrito.filter(
        (item) => String(item.IdCarrito) === String(usuario.carritoId)
      );

      const vehiculosMap = {};
      responseVehiculos.forEach(v => {
        vehiculosMap[v.IdVehiculo] = v;
      });
      
      setVehiculos(vehiculosMap);
      setDetalles(carritoUsuario);
      setReservas(todasReservas); 

      if (carritoUsuario.length === 0) {
        message.info('Tu carrito está vacío');
      }
    } catch (error) {
      console.error('Error al cargar el carrito:', error);
      message.error('Error al cargar el detalle del carrito.');
    } finally {
      setLoading(false);
    }
  };

  const tieneReservaPagada = (idVehiculo) => {
    return reservas.some(reserva => 
      String(reserva.IdVehiculo) === String(idVehiculo) && 
      String(reserva.IdUsuario) === String(usuario.userId) &&
      reserva.Estado === 'Completada'
    );
  };

  const handleReservar = (record) => {
    const vehiculo = vehiculos[record.IdVehiculo];
    setVehiculoSeleccionado({
      ...record,
      vehiculoInfo: vehiculo
    });
    setReservaVisible(true);
    setFechaRecogida(null);
  };

  const calcularFechaDevolucion = (fechaRecogidaMoment, dias) => {
    if (!fechaRecogidaMoment || !dias) return null;
    return fechaRecogidaMoment.clone().add(parseInt(dias), 'days');
  };

  const calcularTotalConIVA = (subtotal) => {
    const iva = parseFloat(subtotal) * 0.15;
    return parseFloat(subtotal) + iva;
  };

  const handleConfirmarReserva = async (values) => {
    try {
      setLoading(true);
      
      if (!vehiculoSeleccionado) {
        message.error('No se ha seleccionado un vehículo');
        return;
      }

      const fechaDevolucion = calcularFechaDevolucion(
        values.pickupAt, 
        vehiculoSeleccionado.Cantidad
      );

      if (!fechaDevolucion) {
        message.error('Error al calcular la fecha de devolución');
        return;
      }

      const totalConIVA = calcularTotalConIVA(vehiculoSeleccionado.Subtotal);

      const reservaData = {
        IdReserva: 0,
        IdUsuario: Number(usuario.userId),
        IdVehiculo: Number(vehiculoSeleccionado.IdVehiculo),
        IdHotel: 1,
        PickupOffice: 1,  
        DropoffOffice: 1, 
        PickupAt: values.pickupAt.format('YYYY-MM-DDTHH:mm:ss'),
        DropoffAt: fechaDevolucion.format('YYYY-MM-DDTHH:mm:ss'),
        DriverAge: Number(values.driverAge),
        Estado: 'Pendiente',
        Total: totalConIVA
      };

      console.log('Datos de reserva a enviar:', reservaData);

      const response = await reservasService.CrearReserva(reservaData);
      console.log('Respuesta del servicio:', response);
      
      message.success('Reserva creada exitosamente');
      setReservaVisible(false);
      form.resetFields();
      setFechaRecogida(null);
      
      await cargarCarrito();
      
    } catch (error) {
      console.error('Error completo al crear la reserva:', error);
      message.error('Error al crear la reserva. Verifique los datos e intente nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleFechaRecogidaChange = (date) => {
    setFechaRecogida(date);
    if (date && vehiculoSeleccionado) {
      const fechaDevolucion = calcularFechaDevolucion(date, vehiculoSeleccionado.Cantidad);
      form.setFieldsValue({
        dropoffAt: fechaDevolucion
      });
    } else {
      form.setFieldsValue({
        dropoffAt: null
      });
    }
  };

  const validateAge = (_, value) => {
    if (!value) {
      return Promise.reject(new Error('Por favor ingrese la edad del conductor'));
    }
    const age = Number(value);
    if (isNaN(age) || age < 18 || age > 100) {
      return Promise.reject(new Error('La edad debe estar entre 18 y 100 años'));
    }
    return Promise.resolve();
  };

  const columns = [
    { 
      title: 'N°', 
      dataIndex: 'IdDetalleCarrito', 
      key: 'IdDetalleCarrito',
      width: 100
    },
    { 
      title: 'Vehículo', 
      dataIndex: 'IdVehiculo', 
      key: 'IdVehiculo',
      render: (idVehiculo) => {
        const vehiculo = vehiculos[idVehiculo];
        return vehiculo ? `${vehiculo.Marca} ${vehiculo.Modelo}` : `ID: ${idVehiculo}`;
      }
    },
    { 
      title: 'Días', 
      dataIndex: 'Cantidad', 
      key: 'Cantidad',
      width: 80,
      align: 'center'
    },
    {
      title: 'Precio/Día ($)',
      key: 'PrecioDia',
      width: 120,
      align: 'right',
      render: (_, record) => {
        const vehiculo = vehiculos[record.IdVehiculo];
        return vehiculo ? `$${parseFloat(vehiculo.PrecioDia).toFixed(2)}` : '-';
      }
    },
    {
      title: 'Subtotal ($)',
      dataIndex: 'Subtotal',
      key: 'Subtotal',
      width: 120,
      align: 'right',
      render: (value) => `$${parseFloat(value).toFixed(2)}`,
    },
    {
      title: 'Acciones',
      key: 'acciones',
      width: 150,
      align: 'center',
      render: (_, record) => {
        const yaPagado = tieneReservaPagada(record.IdVehiculo);
        
        return yaPagado ? (
          <Button 
            type="default" 
            size="small"
            disabled
          >
            Ya Reservado
          </Button>
        ) : (
          <Button 
            type="primary" 
            size="small"
            onClick={() => handleReservar(record)}
          >
            Reservar
          </Button>
        );
      }
    }
  ];

  const calcularTotal = () => {
    return detalles.reduce((total, item) => total + parseFloat(item.Subtotal || 0), 0);
  };

  const calcularTotalConIVAGeneral = () => {
    const subtotal = calcularTotal();
    const iva = subtotal * 0.15;
    return (subtotal + iva).toFixed(2);
  };

  return (
    <>
      <Card
        style={{
          margin: '20px',
          borderRadius: '12px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        }}
      >
        <Title level={3}>
          <ShoppingCartOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          Mi Carrito 
        </Title>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <Spin size="large" />
          </div>
        ) : detalles.length === 0 ? (
          <Empty
            description="Tu carrito está vacío"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" href="/autos">
              Explorar Vehículos
            </Button>
          </Empty>
        ) : (
          <>
            <Table
              dataSource={detalles}
              columns={columns}
              rowKey="IdDetalleCarrito"
              pagination={{ pageSize: 5 }}
              locale={{ emptyText: 'No hay items en el carrito' }}
            />
            <div style={{
              marginTop: '20px',
              padding: '20px',
              background: '#f0f2f5',
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <p style={{ margin: 0, fontSize: '16px' }}>
                  <strong>Total de items:</strong> {detalles.length}
                </p>
                <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>
                  Subtotal: ${calcularTotal().toFixed(2)}
                </p>
                <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>
                  IVA (15%): ${(calcularTotal() * 0.15).toFixed(2)}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Total a pagar:</p>
                <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                  ${calcularTotalConIVAGeneral()}
                </p>
              </div>
            </div>
          </>
        )}
      </Card>

      <Modal
        title="Completar Reserva"
        open={reservaVisible}
        onCancel={() => {
          setReservaVisible(false);
          form.resetFields();
          setFechaRecogida(null);
        }}
        footer={null}
        width={600}
        destroyOnClose
      >
        {vehiculoSeleccionado && (
          <div style={{ marginBottom: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '6px' }}>
            <h4>Vehículo seleccionado:</h4>
            <p><strong>Modelo:</strong> {vehiculoSeleccionado.vehiculoInfo?.Marca} {vehiculoSeleccionado.vehiculoInfo?.Modelo}</p>
            <p><strong>Días de renta:</strong> {vehiculoSeleccionado.Cantidad}</p>
            <p><strong>Subtotal:</strong> ${parseFloat(vehiculoSeleccionado.Subtotal).toFixed(2)}</p>
            <p><strong>IVA (15%):</strong> ${(parseFloat(vehiculoSeleccionado.Subtotal) * 0.15).toFixed(2)}</p>
            <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#52c41a' }}>
              <strong>Total con IVA:</strong> ${calcularTotalConIVA(vehiculoSeleccionado.Subtotal).toFixed(2)}
            </p>
            <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666', fontStyle: 'italic' }}>
              <strong>Nota:</strong> El ID del hotel se establecerá automáticamente en 1.
            </p>
          </div>
        )}

        <Form
          form={form}
          layout="vertical"
          onFinish={handleConfirmarReserva}
          initialValues={{
            driverAge: 18
          }}
        >
          <Form.Item
            name="driverAge"
            label="Edad del conductor"
            rules={[{ validator: validateAge }]}
          >
            <Input 
              type="number" 
              placeholder="Ingrese su edad" 
              min="18" 
              max="100"
            />
          </Form.Item>

          <Form.Item
            name="pickupAt"
            label="Fecha y Hora de Recogida"
            rules={[{ required: true, message: 'Por favor seleccione la fecha de recogida' }]}
          >
            <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              style={{ width: '100%' }}
              placeholder="Seleccione fecha y hora"
              onChange={handleFechaRecogidaChange}
            />
          </Form.Item>

          <Form.Item
            name="dropoffAt"
            label="Fecha y Hora de Devolución (Calculada automáticamente)"
          >
            <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              style={{ width: '100%' }}
              disabled
              placeholder="Se calculará automáticamente basado en los días de renta"
            />
          </Form.Item>

          {fechaRecogida && vehiculoSeleccionado && (
            <div style={{ 
              marginBottom: '16px', 
              padding: '8px 12px', 
              background: '#e6f7ff', 
              border: '1px solid #91d5ff',
              borderRadius: '4px'
            }}>
              <p style={{ margin: 0, fontSize: '12px', color: '#1890ff' }}>
                <strong>Nota:</strong> La fecha de devolución se calcula automáticamente sumando {vehiculoSeleccionado.Cantidad} días a la fecha de recogida.
              </p>
            </div>
          )}

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Button 
              style={{ marginRight: 8 }} 
              onClick={() => {
                setReservaVisible(false);
                form.resetFields();
                setFechaRecogida(null);
              }}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="primary" htmlType="submit" loading={loading}>
              Confirmar Reserva
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CarritoDetalleView;
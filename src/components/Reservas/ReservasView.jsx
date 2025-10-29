import React, { useState } from 'react';
import { 
  Table, 
  Card, 
  Typography, 
  Button, 
  Empty, 
  Modal, 
  Tag, 
  Space,
  Descriptions,
  Divider,
  Alert,
  Form,
  Select,
  Input
} from 'antd';
import { 
  CalendarOutlined, 
  DollarOutlined, 
  EyeOutlined,
  CarOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  CreditCardOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import moment from 'moment';

const { Title, Text } = Typography;
const { confirm } = Modal;
const { Option } = Select;

const ReservasView = ({ 
  reservas = [],
  vehiculos = {},
  loading = false,
  error = null,
  onPagar  
}) => {
  const [detalleVisible, setDetalleVisible] = useState(false);
  const [pagoVisible, setPagoVisible] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);
  const [form] = Form.useForm();

  const handleVerDetalle = (reserva) => {
    setReservaSeleccionada(reserva);
    setDetalleVisible(true);
  };

  const handlePagar = (reserva) => {
    setReservaSeleccionada(reserva);
    setPagoVisible(true);
    form.resetFields();
  };

  const handleConfirmarPago = async (values) => {
    const referencia = values.referencia || `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const pagoData = {
      IdPago: 0,
      IdFactura: 1,
      Metodo: values.metodo,
      Referencia: referencia,
      Monto: parseFloat(reservaSeleccionada.Total),
      Estado: 'Completado',
      FechaPago: new Date().toISOString()
    };

    console.log('💳 Datos de pago a enviar:', pagoData);
    
    const resultado = await onPagar(pagoData, reservaSeleccionada.IdReserva, reservaSeleccionada.IdVehiculo);
  
    if (resultado) {
      setPagoVisible(false);
      form.resetFields();
    }
  };

  const getEstadoTag = (estado) => {
    const estados = {
      'Pendiente': { color: 'orange', text: 'Pendiente', icon: <ExclamationCircleOutlined /> },
      'Confirmada': { color: 'green', text: 'Confirmada', icon: <CheckCircleOutlined /> },
      'Completada': { color: 'blue', text: 'Completada', icon: <CheckCircleOutlined /> },
      'Cancelada': { color: 'red', text: 'Cancelada', icon: <ExclamationCircleOutlined /> },
    };
    
    const estadoConfig = estados[estado] || { color: 'default', text: estado, icon: null };
    return (
      <Tag color={estadoConfig.color} icon={estadoConfig.icon}>
        {estadoConfig.text}
      </Tag>
    );
  };

  const calcularDiasRenta = (pickupAt, dropoffAt) => {
    const inicio = moment(pickupAt);
    const fin = moment(dropoffAt);
    return fin.diff(inicio, 'days');
  };

  const columns = [
    { 
      title: 'ID', 
      dataIndex: 'IdReserva', 
      key: 'IdReserva',
      width: 80,
      align: 'center',
      sorter: (a, b) => a.IdReserva - b.IdReserva,
    },
    { 
      title: 'Vehículo', 
      dataIndex: 'IdVehiculo', 
      key: 'IdVehiculo',
      render: (idVehiculo) => {
        const vehiculo = vehiculos[idVehiculo];
        return vehiculo ? (
          <Space>
            <CarOutlined style={{ color: '#1890ff' }} />
            <div>
              <Text strong>{vehiculo.Marca} {vehiculo.Modelo}</Text>
              <br />
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {vehiculo.Categoria}
              </Text>
            </div>
          </Space>
        ) : (
          <Text type="secondary">ID: {idVehiculo}</Text>
        );
      }
    },
    { 
      title: 'Recogida', 
      dataIndex: 'PickupAt', 
      key: 'PickupAt',
      width: 180,
      sorter: (a, b) => moment(a.PickupAt).valueOf() - moment(b.PickupAt).valueOf(),
      render: (fecha) => (
        <Space direction="vertical" size={0}>
          <Text>{moment(fecha).format('DD/MM/YYYY')}</Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {moment(fecha).format('HH:mm')}
          </Text>
        </Space>
      )
    },
    { 
      title: 'Devolución', 
      dataIndex: 'DropoffAt', 
      key: 'DropoffAt',
      width: 180,
      render: (fecha) => (
        <Space direction="vertical" size={0}>
          <Text>{moment(fecha).format('DD/MM/YYYY')}</Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {moment(fecha).format('HH:mm')}
          </Text>
        </Space>
      )
    },
    {
      title: 'Días',
      key: 'dias',
      width: 80,
      align: 'center',
      render: (_, record) => (
        <Tag icon={<ClockCircleOutlined />} color="blue">
          {calcularDiasRenta(record.PickupAt, record.DropoffAt)}
        </Tag>
      )
    },
    {
      title: 'Total ($)',
      dataIndex: 'Total',
      key: 'Total',
      width: 120,
      align: 'right',
      sorter: (a, b) => parseFloat(a.Total) - parseFloat(b.Total),
      render: (value) => (
        <Text strong style={{ color: '#52c41a', fontSize: '16px' }}>
          ${parseFloat(value).toFixed(2)}
        </Text>
      )
    },
    {
      title: 'Estado',
      dataIndex: 'Estado',
      key: 'Estado',
      width: 120,
      align: 'center',
      filters: [
        { text: 'Pendiente', value: 'Pendiente' },
        { text: 'Confirmada', value: 'Confirmada' },
        { text: 'Completada', value: 'Completada' },
        { text: 'Cancelada', value: 'Cancelada' },
      ],
      onFilter: (value, record) => record.Estado === value,
      render: (estado) => getEstadoTag(estado)
    },
    {
      title: 'Acciones',
      key: 'acciones',
      width: 150,
      align: 'center',
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button 
            type="primary" 
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleVerDetalle(record)}
          >
            Ver
          </Button>
          
          
          {record.Estado !== 'Completada' && (
            <Button 
              type="primary"
              size="small"
              icon={<DollarOutlined />}
              onClick={() => handlePagar(record)}
              style={{ background: '#52c41a', borderColor: '#52c41a' }}
            >
              Pagar
            </Button>
          )}

          
          {record.Estado === 'Completada' && (
            <Tag 
              color="green" 
              icon={<CheckCircleOutlined />}
              style={{ 
                padding: '4px 8px', 
                fontSize: '12px',
                height: 'auto'
              }}
            >
              Pagado
            </Tag>
          )}
        </Space>
      )
    }
  ];

  const calcularTotalReservas = () => {
    return reservas.reduce((total, reserva) => total + parseFloat(reserva.Total || 0), 0);
  };

  const estadisticas = {
    pendientes: reservas.filter(r => r.Estado === 'Pendiente').length,
    completadas: reservas.filter(r => r.Estado === 'Completada').length,
    canceladas: reservas.filter(r => r.Estado === 'Cancelada').length,
  };

  if (error) {
    return (
      <div style={{ padding: '40px' }}>
        <Alert
          message="Error"
          description={error}
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <div style={{ padding: '40px' }}>
      <Card
        style={{
          borderRadius: '12px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        }}
        loading={loading}
      >
        <Title level={3}>
          <CalendarOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          Mis Reservas
        </Title>

        {reservas.length === 0 ? (
          <Empty
            description="No tienes reservas registradas"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" href="/autos">
              Explorar Vehículos
            </Button>
          </Empty>
        ) : (
          <>
            <Table
              dataSource={reservas}
              columns={columns}
              rowKey="IdReserva"
              pagination={{ 
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total) => `Total: ${total} reservas`
              }}
              locale={{ emptyText: 'No hay reservas' }}
              scroll={{ x: 1200 }}
            />
            
            <div style={{
              marginTop: '20px',
              padding: '20px',
              background: '#f0f2f5',
              borderRadius: '8px',
            }}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '15px',
                marginBottom: '15px'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <Text type="secondary">Total de Reservas</Text>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
                    {reservas.length}
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Text type="secondary">Pendientes</Text>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fa8c16' }}>
                    {estadisticas.pendientes}
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Text type="secondary">Completadas</Text>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                    {estadisticas.completadas}
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Text type="secondary">Monto Total</Text>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                    ${calcularTotalReservas().toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </Card>

      {/* Modal de Detalle */}
      <Modal
        title={
          <span>
            <EyeOutlined style={{ marginRight: 8, color: '#1890ff' }} />
            Detalle de Reserva #{reservaSeleccionada?.IdReserva}
          </span>
        }
        open={detalleVisible}
        onCancel={() => setDetalleVisible(false)}
        footer={[
          <Button key="close" type="primary" onClick={() => setDetalleVisible(false)}>
            Cerrar
          </Button>
        ]}
        width={700}
      >
        {reservaSeleccionada && (
          <div>
            <Descriptions bordered column={2} size="small">
              <Descriptions.Item label="Estado" span={2}>
                {getEstadoTag(reservaSeleccionada.Estado)}
              </Descriptions.Item>
              
              <Descriptions.Item label="Vehículo" span={2}>
                {vehiculos[reservaSeleccionada.IdVehiculo] ? (
                  <Space direction="vertical" size={0}>
                    <Text strong>
                      {vehiculos[reservaSeleccionada.IdVehiculo].Marca}{' '}
                      {vehiculos[reservaSeleccionada.IdVehiculo].Modelo}
                    </Text>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      {vehiculos[reservaSeleccionada.IdVehiculo].Categoria} -{' '}
                      {vehiculos[reservaSeleccionada.IdVehiculo].TipoCombustible}
                    </Text>
                  </Space>
                ) : (
                  <Text type="secondary">ID: {reservaSeleccionada.IdVehiculo}</Text>
                )}
              </Descriptions.Item>

              <Descriptions.Item label="Oficina de Recogida">
                Oficina Central
              </Descriptions.Item>
              
              <Descriptions.Item label="Oficina de Devolución">
                Oficina Central
              </Descriptions.Item>

              <Descriptions.Item label="Fecha de Recogida">
                {moment(reservaSeleccionada.PickupAt).format('DD/MM/YYYY HH:mm')}
              </Descriptions.Item>

              <Descriptions.Item label="Fecha de Devolución">
                {moment(reservaSeleccionada.DropoffAt).format('DD/MM/YYYY HH:mm')}
              </Descriptions.Item>

              <Descriptions.Item label="Días de Renta">
                <Tag color="blue" icon={<ClockCircleOutlined />}>
                  {calcularDiasRenta(reservaSeleccionada.PickupAt, reservaSeleccionada.DropoffAt)} días
                </Tag>
              </Descriptions.Item>

              <Descriptions.Item label="Edad del Conductor">
                {reservaSeleccionada.DriverAge} años
              </Descriptions.Item>

              <Descriptions.Item label="Subtotal" span={2}>
                ${(parseFloat(reservaSeleccionada.Total) / 1.15).toFixed(2)}
              </Descriptions.Item>

              <Descriptions.Item label="IVA (15%)" span={2}>
                ${(parseFloat(reservaSeleccionada.Total) - (parseFloat(reservaSeleccionada.Total) / 1.15)).toFixed(2)}
              </Descriptions.Item>

              <Descriptions.Item label="Total" span={2}>
                <Text strong style={{ color: '#52c41a', fontSize: '18px' }}>
                  ${parseFloat(reservaSeleccionada.Total).toFixed(2)}
                </Text>
              </Descriptions.Item>
            </Descriptions>

            {vehiculos[reservaSeleccionada.IdVehiculo] && (
              <>
                <Divider />
                <div style={{ 
                  padding: '15px', 
                  background: '#f5f5f5', 
                  borderRadius: '6px' 
                }}>
                  <Title level={5}>Información del Vehículo</Title>
                  <Descriptions size="small" column={2}>
                    <Descriptions.Item label="Transmisión">
                      {vehiculos[reservaSeleccionada.IdVehiculo].Transmision}
                    </Descriptions.Item>
                    <Descriptions.Item label="Precio por Día">
                      ${parseFloat(vehiculos[reservaSeleccionada.IdVehiculo].PrecioDia).toFixed(2)}
                    </Descriptions.Item>
                  </Descriptions>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>

      {/* Modal de Pago - SOLO SE MUESTRA SI LA RESERVA NO ESTÁ COMPLETADA */}
      <Modal
        title={
          <span>
            <CreditCardOutlined style={{ marginRight: 8, color: '#52c41a' }} />
            Procesar Pago - Reserva #{reservaSeleccionada?.IdReserva}
          </span>
        }
        open={pagoVisible && reservaSeleccionada?.Estado !== 'Completada'}
        onCancel={() => {
          setPagoVisible(false);
          form.resetFields();
        }}
        footer={null}
        width={500}
      >
        {reservaSeleccionada && (
          <>
            <div style={{ 
              marginBottom: '20px', 
              padding: '15px', 
              background: '#f5f5f5', 
              borderRadius: '6px' 
            }}>
              <h4>Resumen del Pago</h4>
              <p><strong>Vehículo:</strong> {vehiculos[reservaSeleccionada.IdVehiculo]?.Marca} {vehiculos[reservaSeleccionada.IdVehiculo]?.Modelo}</p>
              <p><strong>Días:</strong> {calcularDiasRenta(reservaSeleccionada.PickupAt, reservaSeleccionada.DropoffAt)}</p>
              <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#52c41a' }}>
                <strong>Total a pagar:</strong> ${parseFloat(reservaSeleccionada.Total).toFixed(2)}
              </p>
            </div>

            <Form
              form={form}
              layout="vertical"
              onFinish={handleConfirmarPago}
              initialValues={{
                metodo: 'Tarjeta de Crédito'
              }}
            >
              <Form.Item
                name="metodo"
                label="Método de Pago"
                rules={[{ required: true, message: 'Por favor seleccione un método de pago' }]}
              >
                <Select placeholder="Seleccione método de pago">
                  <Option value="Tarjeta de Crédito">Tarjeta de Crédito</Option>
                  <Option value="Tarjeta de Débito">Tarjeta de Débito</Option>
                  <Option value="Transferencia Bancaria">Transferencia Bancaria</Option>
                  <Option value="Efectivo">Efectivo</Option>
                  <Option value="PayPal">PayPal</Option>
                </Select>
              </Form.Item>
              <Alert
                message="Información"
                description="La fecha del pago se registrará automáticamente al confirmar la transacción."
                type="info"
                showIcon
                style={{ marginBottom: '16px' }}
              />

              <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
                <Button 
                  style={{ marginRight: 8 }} 
                  onClick={() => {
                    setPagoVisible(false);
                    form.resetFields();
                  }}
                >
                  Cancelar
                </Button>
                <Button 
                  type="primary" 
                  htmlType="submit"
                  icon={<CreditCardOutlined />}
                  style={{ background: '#52c41a', borderColor: '#52c41a' }}
                >
                  Confirmar Pago
                </Button>
              </Form.Item>
            </Form>
          </>
        )}
      </Modal>
    </div>
  );
};

export default ReservasView;
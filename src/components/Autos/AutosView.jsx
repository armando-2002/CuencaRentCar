import React, { useState, useEffect } from 'react';
import { Card, Button, Modal, Form, Input, InputNumber, Select, Switch, Row, Col, Tag, message, Spin, Tooltip } from 'antd';
import { ExclamationCircleOutlined, EyeOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import './Autos.css';
import { isAdmin } from '../../services/auth';
import { obtenerImagenVehiculo, PLACEHOLDER_IMG } from '../../utils/vehiculoImagenes';
import AgenciasService from '../../services/agenciaService';

const { Option } = Select;

const AutosView = ({ autos = [], loading, error, onEditar, onEliminar, onCrear, onAgregarAlCarrito }) => {
  const userIsAdmin = isAdmin();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalEliminarVisible, setModalEliminarVisible] = useState(false);
  const [detallesVisible, setDetallesVisible] = useState(false);
  const [modalAgenciaVisible, setModalAgenciaVisible] = useState(false);
  const [modalCarritoVisible, setModalCarritoVisible] = useState(false); // ← NUEVO
  const [autoActual, setAutoActual] = useState(null);
  const [autoAEliminar, setAutoAEliminar] = useState(null);
  const [agenciaSeleccionada, setAgenciaSeleccionada] = useState(null);
  const [autoParaCarrito, setAutoParaCarrito] = useState(null); // ← NUEVO
  const [eliminandoAuto, setEliminandoAuto] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [agregandoCarrito, setAgregandoCarrito] = useState(false); // ← NUEVO
  const [agencias, setAgencias] = useState([]);
  const [cargandoAgencias, setCargandoAgencias] = useState(false);
  const [form] = Form.useForm();
  const [formCarrito] = Form.useForm(); // ← NUEVO: Formulario para carrito

  const agenciasService = new AgenciasService();
  const listaAutos = Array.isArray(autos) ? autos : [];

  useEffect(() => {
    cargarAgencias();
  }, []);

  const cargarAgencias = async () => {
    setCargandoAgencias(true);
    try {
      const datos = await agenciasService.ObtenerAgencias();
      console.log('📍 Agencias cargadas:', datos);
      setAgencias(datos);
    } catch (err) {
      console.error('Error cargando agencias:', err);
      message.error('No se pudieron cargar las agencias');
    } finally {
      setCargandoAgencias(false);
    }
  };

  const obtenerNombreAgencia = (idAgencia) => {
    const agencia = agencias.find(a => parseInt(a.IdAgencia) === parseInt(idAgencia));
    return agencia ? agencia.Nombre : 'Cargando...';
  };

  const verDetallesAgencia = async (idAgencia) => {
    const agencia = agencias.find(a => parseInt(a.IdAgencia) === parseInt(idAgencia));
    if (agencia) {
      setAgenciaSeleccionada(agencia);
      setModalAgenciaVisible(true);
    } else {
      message.warning('No se encontró información de la agencia');
    }
  };

  // ✅ NUEVO: Abrir modal para agregar al carrito
  const abrirModalCarrito = (auto) => {
    if (auto.Estado !== "Disponible") {
      message.warning('Este vehículo no está disponible');
      return;
    }
    setAutoParaCarrito(auto);
    formCarrito.resetFields();
    formCarrito.setFieldsValue({ dias: 1 });
    setModalCarritoVisible(true);
  };

  const confirmarAgregarCarrito = async () => {
    try {
      const values = await formCarrito.validateFields();
      setAgregandoCarrito(true);

      const dias = parseInt(values.dias);
      const precioPorDia = parseFloat(autoParaCarrito.PrecioDia);
      const subtotal = dias * precioPorDia;

      const resultado = await onAgregarAlCarrito(autoParaCarrito.IdVehiculo, dias, subtotal);

      if (resultado) {
        message.success(`${autoParaCarrito.Marca} ${autoParaCarrito.Modelo} agregado al carrito`);
        setModalCarritoVisible(false);
        setAutoParaCarrito(null);
        formCarrito.resetFields();
      } else {
        message.error('No se pudo agregar al carrito');
      }
    } catch (err) {
      console.error('Error al agregar al carrito:', err);
      message.error('Error al agregar al carrito: ' + (err.message || 'Error desconocido'));
    } finally {
      setAgregandoCarrito(false);
    }
  };

  const abrirModalEliminar = (auto) => {
    setAutoAEliminar(auto);
    setModalEliminarVisible(true);
  };

  const confirmarEliminar = async () => {
    if (!autoAEliminar) return;
    
    setEliminandoAuto(true);
    try {
      const resultado = await onEliminar(autoAEliminar.IdVehiculo);
      if (resultado !== false) {
        message.success('Vehículo eliminado correctamente');
        setModalEliminarVisible(false);
        setAutoAEliminar(null);
      } else {
        message.error('No se pudo eliminar el vehículo');
      }
    } catch (err) {
      console.error('Error al eliminar:', err);
      message.error('Error al eliminar el vehículo: ' + (err.message || 'Error desconocido'));
    } finally {
      setEliminandoAuto(false);
    }
  };

  const cancelarEliminar = () => {
    setModalEliminarVisible(false);
    setAutoAEliminar(null);
  };

  const abrirModal = (auto = null) => {
    setAutoActual(auto);
    if (auto) {
      form.setFieldsValue({
        Marca: auto.Marca || '',
        Modelo: auto.Modelo || '',
        Categoria: auto.Categoria || 'Sedán',
        Transmision: auto.Transmision || 'Automática',
        PrecioDia: parseFloat(auto.PrecioDia) || 0,
        IdAgencia: parseInt(auto.IdAgencia) || (agencias.length > 0 ? parseInt(agencias[0].IdAgencia) : 1),
        Estado: auto.Estado === "Disponible"
      });
    } else {
      form.resetFields();
      form.setFieldsValue({
        Categoria: 'Sedán',
        Transmision: 'Automática',
        IdAgencia: agencias.length > 0 ? parseInt(agencias[0].IdAgencia) : 1,
        Estado: true
      });
    }
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setAutoActual(null);
    setSubmitLoading(false);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitLoading(true);
      
      const payload = {
        Marca: values.Marca,
        Modelo: values.Modelo,
        Categoria: values.Categoria,
        Transmision: values.Transmision,
        PrecioDia: parseFloat(values.PrecioDia) || 0,
        IdAgencia: parseInt(values.IdAgencia),
        Estado: values.Estado ? "Disponible" : "No Disponible"
      };

      if (autoActual) {
        payload.IdVehiculo = autoActual.IdVehiculo;
      }

      console.log('Payload a enviar:', payload);

      let success = false;
      if (autoActual) {
        success = await onEditar(autoActual.IdVehiculo, payload);
        if (success) {
          message.success('Vehículo actualizado correctamente');
        } else {
          message.error('No se pudo actualizar el vehículo');
        }
      } else {
        success = await onCrear(payload);
        if (success) {
          message.success('Vehículo creado correctamente');
        } else {
          message.error('No se pudo crear el vehículo');
        }
      }

      if (success) cerrarModal();
    } catch (error) {
      console.error('Error en validación del formulario:', error);
      message.error('Error al guardar: ' + (error.message || 'Error desconocido'));
    } finally {
      setSubmitLoading(false);
    }
  };

  const verDetalles = (auto) => {
    setAutoActual(auto);
    setDetallesVisible(true);
  };

  const cerrarDetalles = () => {
    setDetallesVisible(false);
    setAutoActual(null);
  };

  const obtenerImagenAuto = (auto) => {
    return obtenerImagenVehiculo(auto.IdVehiculo);
  };

  if (loading) return <div className="loading">Cargando autos...</div>;
  if (error) return <div className="error">Error: {typeof error === 'string' ? error : error?.mensaje || 'Error desconocido'}</div>;

  return (
    <div className="autos-container">
      <div className="autos-header">
        <h2>Gestión de Autos ({listaAutos.length})</h2>
        {userIsAdmin && (
        <Button type="primary" size="large" onClick={() => abrirModal()}>+ Crear Nuevo Auto</Button>)}
      </div>

      {listaAutos.length === 0 ? (
        <div className="empty-state">
          <p>No hay autos disponibles</p>
          {userIsAdmin && <Button type="primary" onClick={() => abrirModal()}>Crear primer auto</Button>}
        </div>
      ) : (
        <Row gutter={[16, 16]} className="autos-grid">
          {listaAutos.map((auto) => (
            <Col key={auto.IdVehiculo} xs={24} sm={12} md={8} lg={6}>
              <Card
                className="auto-card"
                hoverable
                cover={
                  <div className="card-image-container">
                    <img
                      alt={`${auto.Marca} ${auto.Modelo}`}
                      src={obtenerImagenAuto(auto)}
                      className="auto-image"
                      onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                    />
                    <div className="card-badges">
                      {auto.Estado === "Disponible" ? <Tag color="green">Disponible</Tag> : <Tag color="red">No Disponible</Tag>}
                      <Tag color="blue">{auto.Categoria}</Tag>
                    </div>
                  </div>
                }
                actions={[
                  ...(userIsAdmin ? [
                    <Button type="link" onClick={() => abrirModal(auto)}>Editar</Button>,
                    <Button type="link" danger onClick={() => abrirModalEliminar(auto)}>Eliminar</Button>,
                  ] : [
                    <Button 
                      type="link" 
                      icon={<ShoppingCartOutlined />}
                      onClick={() => abrirModalCarrito(auto)}
                      disabled={auto.Estado !== "Disponible"}
                    >
                      Añadir
                    </Button>
                  ]),
                  <Button type="link" onClick={() => verDetalles(auto)}>Ver detalles</Button>
                ]}
              >
                <div className="card-content">
                  <h3 className="auto-title">{auto.Marca} {auto.Modelo}</h3>
                  <p className="auto-info"><strong>ID:</strong> {auto.IdVehiculo}</p>
                  <p className="auto-price"><strong>Precio/día:</strong> ${parseFloat(auto.PrecioDia || 0).toFixed(2)}</p>
                  <div className="auto-features">
                    <Tag>{auto.Transmision}</Tag>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <Modal
        title={autoActual ? `Editar ${autoActual.Marca} ${autoActual.Modelo}` : 'Crear Nuevo Auto'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={cerrarModal}
        okText="Guardar"
        cancelText="Cancelar"
        width={700}
        confirmLoading={submitLoading}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="Marca" 
                label="Marca" 
                rules={[{ required: true, message: 'Ingresa la marca' }, { max: 50 }]}
              >
                <Input placeholder="Ej: Toyota, Honda" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="Modelo" 
                label="Modelo" 
                rules={[{ required: true, message: 'Ingresa el modelo' }, { max: 50 }]}
              >
                <Input placeholder="Ej: Corolla, Civic" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="PrecioDia" 
                label="Precio por día" 
                rules={[{ required: true, message: 'Ingresa el precio' }, { type: 'number', min: 0 }]}
              >
                <InputNumber 
                  placeholder="50.00" 
                  min={0} 
                  step={0.01} 
                  precision={2} 
                  style={{ width: '100%' }} 
                  prefix="$" 
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="Categoria" 
                label="Categoría" 
                rules={[{ required: true, message: 'Selecciona la categoría' }]}
              >
                <Select placeholder="Selecciona categoría">
                  <Option value="Sedán">Sedán</Option>
                  <Option value="SUV">SUV</Option>
                  <Option value="Hatchback">Hatchback</Option>
                  <Option value="Pickup">Pickup</Option>
                  <Option value="Deportivo">Deportivo</Option>
                  <Option value="Lujo">Lujo</Option>
                  <Option value="Compacto">Compacto</Option>
                  <Option value="Familiar">Familiar</Option>
                  <Option value="economy">Economy</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="Transmision" 
                label="Transmisión" 
                rules={[{ required: true, message: 'Selecciona el tipo de transmisión' }]}
              >
                <Select placeholder="Tipo de transmisión">
                  <Option value="Automática">Automática</Option>
                  <Option value="Manual">Manual</Option>
                  <Option value="CVT">CVT</Option>
                  <Option value="AT">AT (Automática)</Option>
                  <Option value="MT">MT (Manual)</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="IdAgencia" 
                label="Agencia" 
                rules={[{ required: true, message: 'Selecciona la agencia' }]}
              >
                <Select 
                  placeholder="Selecciona la agencia"
                  loading={cargandoAgencias}
                  notFoundContent={cargandoAgencias ? <Spin size="small" /> : 'No hay agencias'}
                >
                  {agencias.map(agencia => (
                    <Option key={agencia.IdAgencia} value={parseInt(agencia.IdAgencia)}>
                      {agencia.Nombre}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="Estado" 
                label="Disponible para renta" 
                valuePropName="checked"
              >
                <Switch checkedChildren="Sí" unCheckedChildren="No" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      <Modal
        title="Confirmar Eliminación"
        open={modalEliminarVisible}
        onOk={confirmarEliminar}
        onCancel={cancelarEliminar}
        okText="Sí, eliminar"
        cancelText="Cancelar"
        confirmLoading={eliminandoAuto}
        okButtonProps={{ danger: true }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ExclamationCircleOutlined style={{ fontSize: '24px', color: '#ff4d4f' }} />
          <div>
            <p style={{ margin: 0, fontWeight: 'bold' }}>
              ¿Estás seguro de eliminar este vehículo?
            </p>
            {autoAEliminar && (
              <p style={{ margin: '8px 0 0 0' }}>
                Se eliminará permanentemente <strong>{autoAEliminar.Marca} {autoAEliminar.Modelo}</strong>
                <br />
                ID: {autoAEliminar.IdVehiculo} | Categoría: {autoAEliminar.Categoria}
              </p>
            )}
            <p style={{ margin: '8px 0 0 0', color: '#666' }}>
              Esta acción no se puede deshacer.
            </p>
          </div>
        </div>
      </Modal>

      <Modal
        title={`Detalles - ${autoActual?.Marca || ''} ${autoActual?.Modelo || ''}`}
        open={detallesVisible}
        onCancel={cerrarDetalles}
        footer={[
          <Button key="close" onClick={cerrarDetalles}>Cerrar</Button>,
          ...(userIsAdmin ? [
            <Button key="edit" type="primary" onClick={() => { cerrarDetalles(); abrirModal(autoActual); }}>
              Editar Auto
            </Button>
           ] : []),
        ]}
        width={600}
      >
        {autoActual && (
          <div className="detalles-completos">
            <div className="detalle-imagen-container">
              <img
                src={obtenerImagenAuto(autoActual)}
                alt={`${autoActual.Marca} ${autoActual.Modelo}`}
                className="detalle-imagen"
                onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
              />
            </div>

            <Row gutter={16} className="detalle-info" style={{ marginTop: 16 }}>
              <Col span={12}>
                <h4>Información Básica</h4>
                <p><strong>ID Vehículo:</strong> {autoActual.IdVehiculo}</p>
                <p><strong>Marca:</strong> {autoActual.Marca}</p>
                <p><strong>Modelo:</strong> {autoActual.Modelo}</p>
                <p><strong>Categoría:</strong> {autoActual.Categoria}</p>
              </Col>

              <Col span={12}>
                <h4>Especificaciones</h4>
                <p><strong>Precio/día:</strong> ${parseFloat(autoActual.PrecioDia || 0).toFixed(2)}</p>
                <p><strong>Transmisión:</strong> {autoActual.Transmision}</p>
                <p>
                  <strong>Estado:</strong> 
                  {autoActual.Estado === "Disponible" ? 
                    <Tag color="green" style={{marginLeft: 8}}>Disponible</Tag> : 
                    <Tag color="red" style={{marginLeft: 8}}>No disponible</Tag>
                  }
                </p>
                <p>
                  <strong>Agencia:</strong> {obtenerNombreAgencia(autoActual.IdAgencia)}
                  <Tooltip title="Ver detalles de la agencia">
                    <Button 
                      type="link" 
                      icon={<EyeOutlined />} 
                      size="small"
                      onClick={() => verDetallesAgencia(autoActual.IdAgencia)}
                      style={{ marginLeft: 8, padding: 0 }}
                    />
                  </Tooltip>
                </p>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
      <Modal
        title={<div style={{ textAlign: 'center' }}>📍 Detalles de la Agencia</div>}
        open={modalAgenciaVisible}
        onCancel={() => setModalAgenciaVisible(false)}
        footer={[
          <Button key="close" type="primary" onClick={() => setModalAgenciaVisible(false)}>
            Cerrar
          </Button>
        ]}
        width={500}
      >
        {agenciaSeleccionada && (
          <div style={{ padding: '16px 0' }}>
            <p><strong>🏢 Nombre:</strong> {agenciaSeleccionada.Nombre}</p>
            <p><strong>🌆 Ciudad:</strong> {agenciaSeleccionada.Ciudad}</p>
            <p><strong>📍 Dirección:</strong> {agenciaSeleccionada.Direccion}</p>
            <p><strong>📞 Teléfono:</strong> {agenciaSeleccionada.Telefono}</p>
          </div>
        )}
      </Modal>
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingCartOutlined style={{ color: '#1890ff' }} />
            Añadir al Carrito
          </div>
        }
        open={modalCarritoVisible}
        onOk={confirmarAgregarCarrito}
        onCancel={() => {
          setModalCarritoVisible(false);
          setAutoParaCarrito(null);
          formCarrito.resetFields();
        }}
        okText="Agregar al Carrito"
        cancelText="Cancelar"
        confirmLoading={agregandoCarrito}
        width={500}
      >
        {autoParaCarrito && (
          <div>
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <img
                src={obtenerImagenAuto(autoParaCarrito)}
                alt={`${autoParaCarrito.Marca} ${autoParaCarrito.Modelo}`}
                style={{ width: '100%', maxWidth: '300px', borderRadius: '8px' }}
                onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
              />
              <h3 style={{ marginTop: '12px' }}>
                {autoParaCarrito.Marca} {autoParaCarrito.Modelo}
              </h3>
              <p style={{ fontSize: '18px', color: '#1890ff', fontWeight: 'bold' }}>
                ${parseFloat(autoParaCarrito.PrecioDia).toFixed(2)} / día
              </p>
            </div>

            <Form form={formCarrito} layout="vertical">
              <Form.Item
                name="dias"
                label="¿Cuántos días deseas rentar?"
                rules={[
                  { required: true, message: 'Ingresa la cantidad de días' },
                  { type: 'number', min: 1, message: 'Mínimo 1 día' }
                ]}
              >
                <InputNumber
                  placeholder="Ej: 3"
                  min={1}
                  style={{ width: '100%' }}
                  onChange={(value) => {
                    if (value) {
                      const subtotal = value * parseFloat(autoParaCarrito.PrecioDia);
                      formCarrito.setFieldsValue({ subtotalCalculado: subtotal });
                    }
                  }}
                />
              </Form.Item>

              <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.dias !== currentValues.dias}>
                {() => {
                  const dias = formCarrito.getFieldValue('dias') || 1;
                  const subtotal = dias * parseFloat(autoParaCarrito.PrecioDia);
                  return (
                    <div style={{
                      padding: '16px',
                      background: '#f0f2f5',
                      borderRadius: '8px',
                      marginTop: '16px'
                    }}>
                      <Row justify="space-between" style={{ marginBottom: '8px' }}>
                        <Col><strong>Días:</strong></Col>
                        <Col>{dias}</Col>
                      </Row>
                      <Row justify="space-between" style={{ marginBottom: '8px' }}>
                        <Col><strong>Precio/día:</strong></Col>
                        <Col>${parseFloat(autoParaCarrito.PrecioDia).toFixed(2)}</Col>
                      </Row>
                      <Row justify="space-between" style={{ borderTop: '2px solid #d9d9d9', paddingTop: '8px' }}>
                        <Col><strong style={{ fontSize: '16px' }}>Subtotal:</strong></Col>
                        <Col><strong style={{ fontSize: '16px', color: '#52c41a' }}>${subtotal.toFixed(2)}</strong></Col>
                      </Row>
                    </div>
                  );
                }}
              </Form.Item>
            </Form>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AutosView;
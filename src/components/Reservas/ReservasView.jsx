import React, { useState } from 'react';
import { Card, Button, Modal, Form, Input, DatePicker, message, Row, Col, Select } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import './Reservas.css';
import moment from 'moment';

const { confirm } = Modal;
const { Option } = Select;

const ReservasView = ({ reservas, loading, error, onEditar, onEliminar, onCrear }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [reservaActual, setReservaActual] = useState(null);
  const [detalleVisible, setDetalleVisible] = useState(false);
  const [form] = Form.useForm();

  // Modal crear/editar
  const abrirModal = (reserva = null) => {
    setReservaActual(reserva);
    if (reserva) {
      form.setFieldsValue({
        IdUsuario: reserva.IdUsuario,
        FechaReserva: reserva.FechaReserva ? moment(reserva.FechaReserva) : null,
        Estado: reserva.Estado || '',
        MetodoPago: reserva.MetodoPago || '',
        Total: reserva.Total || 0,
      });
    } else {
      form.resetFields();
    }
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setReservaActual(null);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const payload = { ...reservaActual, ...values };
      if (reservaActual) {
        await onEditar(reservaActual.IdReserva, payload);
        message.success('Reserva actualizada correctamente');
      } else {
        await onCrear(payload);
        message.success('Reserva creada correctamente');
      }
      cerrarModal();
    } catch (err) {
      message.error('Error al guardar la reserva. Revisa los campos.');
    }
  };

  // Modal detalle
  const abrirDetalle = (reserva) => {
    setReservaActual(reserva);
    setDetalleVisible(true);
  };
  const cerrarDetalle = () => {
    setDetalleVisible(false);
    setReservaActual(null);
  };

  const handleEliminar = (reserva) => {
    confirm({
      title: '¿Estás seguro de eliminar esta reserva?',
      icon: <ExclamationCircleOutlined />,
      content: `Reserva ID: ${reserva.IdReserva}`,
      okText: 'Sí',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        onEliminar(reserva.IdReserva);
        message.success('Reserva eliminada correctamente');
      },
    });
  };

  if (loading) return <p>Cargando reservas...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error?.mensaje || error}</p>;

  return (
    <div className="reservas-container">
      <div className="reservas-header">
        <Button type="primary" onClick={() => abrirModal()}>Crear Reserva</Button>
      </div>

      <Row gutter={[16, 16]} className="reservas-row">
        {reservas && reservas.length > 0 ? (
          reservas.map((reserva) => (
            <Col key={reserva.IdReserva} xs={24} sm={12} md={8}>
              <Card
                title={`Reserva #${reserva.IdReserva}`}
                bordered
                actions={[
                  <Button type="link" onClick={() => abrirModal(reserva)}>Editar</Button>,
                  <Button type="link" danger onClick={() => handleEliminar(reserva)}>Eliminar</Button>,
                  <Button type="link" onClick={() => abrirDetalle(reserva)}>Ver detalles</Button>,
                ]}
              >
                <p><strong>Usuario:</strong> {reserva.IdUsuario}</p>
                <p><strong>Fecha:</strong> {reserva.FechaReserva}</p>
                <p><strong>Estado:</strong> {reserva.Estado}</p>
                <p><strong>Total:</strong> {reserva.Total}</p>
              </Card>
            </Col>
          ))
        ) : (
          <p>No hay reservas disponibles</p>
        )}
      </Row>

      {/* Modal crear/editar */}
      <Modal
        title={reservaActual ? 'Editar Reserva' : 'Crear Reserva'}
        visible={modalVisible}
        onOk={handleSubmit}
        onCancel={cerrarModal}
        okText="Guardar"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="IdUsuario" label="ID Usuario" rules={[{ required: true, message: 'Ingresa el ID del usuario' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="FechaReserva" label="Fecha de reserva" rules={[{ required: true, message: 'Ingresa la fecha' }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="Estado" label="Estado" rules={[{ required: true, message: 'Ingresa el estado' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="MetodoPago" label="Método de pago">
            <Select>
              <Option value="Efectivo">Efectivo</Option>
              <Option value="Tarjeta">Tarjeta</Option>
              <Option value="Transferencia">Transferencia</Option>
            </Select>
          </Form.Item>
          <Form.Item name="Total" label="Total">
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal detalle */}
      <Modal
        title={`Detalles Reserva #${reservaActual?.IdReserva || ''}`}
        visible={detalleVisible}
        onOk={cerrarDetalle}
        onCancel={cerrarDetalle}
        okText="Cerrar"
      >
        {reservaActual && (
          <>
            <p><strong>ID Reserva:</strong> {reservaActual.IdReserva}</p>
            <p><strong>ID Usuario:</strong> {reservaActual.IdUsuario}</p>
            <p><strong>Fecha:</strong> {reservaActual.FechaReserva}</p>
            <p><strong>Estado:</strong> {reservaActual.Estado}</p>
            <p><strong>Método de pago:</strong> {reservaActual.MetodoPago}</p>
            <p><strong>Total:</strong> {reservaActual.Total}</p>
            <p><strong>ID Descuento:</strong> {reservaActual.IdDescuento}</p>
          </>
        )}
      </Modal>
    </div>
  );
};

export default ReservasView;

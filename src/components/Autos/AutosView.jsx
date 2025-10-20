import React, { useState } from 'react';
import { Card, Button, Modal, Form, Input, message, Row, Col, Tag } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import './Autos.css';

const { confirm } = Modal;

const AutosView = ({ autos = [], loading, error, onEditar, onEliminar, onCrear }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [detallesVisible, setDetallesVisible] = useState(false);
  const [autoActual, setAutoActual] = useState(null);
  const [form] = Form.useForm();

  // Datos de prueba si no hay conexión o autos
  const autosPrueba = [
    {
      IdAuto: 1,
      Marca: 'Chevrolet',
      Modelo: 'Tracker',
      Placa: 'ABC-123',
      Descripcion: 'SUV moderna, ideal para ciudad y carretera.',
      Anio: 2023,
      PrecioPorDia: 85.5,
      CajaCambios: 'Automática',
      CantidadPuertas: 4,
      AireAcondicionado: true,
      Categoria: 'SUV',
      Disponible: true,
      Imagen: 'https://res.cloudinary.com/djsjhiene/image/upload/v1760917293/Chevrolet_weeaqs.jpg'
    },
    {
      IdAuto: 2,
      Marca: "Toyota",
      Modelo: "Corolla",
      Anio: 2021,
      PrecioPorDia: 58.0,
      Disponible: false,
      Categoria: "Sedán",
      Color: "Blanco",
      CajaCambios: "Manual",
      CantidadPuertas: 4,
      AireAcondicionado: true,
      Descripcion: "Clásico sedán confiable y económico.",
      Imagen: "https://res.cloudinary.com/djsjhiene/image/upload/v1760917293/Chevrolet_weeaqs.jpg"
    },
    {
      IdAuto: 2,
      Marca: "Toyota",
      Modelo: "Corolla",
      Anio: 2021,
      PrecioPorDia: 58.0,
      Disponible: false,
      Categoria: "Sedán",
      Color: "Blanco",
      CajaCambios: "Manual",
      CantidadPuertas: 4,
      AireAcondicionado: true,
      Descripcion: "Clásico sedán confiable y económico.",
      Imagen: "https://res.cloudinary.com/djsjhiene/image/upload/v1760917293/Chevrolet_weeaqs.jpg"
    },{
      IdAuto: 2,
      Marca: "Toyota",
      Modelo: "Corolla",
      Anio: 2021,
      PrecioPorDia: 58.0,
      Disponible: false,
      Categoria: "Sedán",
      Color: "Blanco",
      CajaCambios: "Manual",
      CantidadPuertas: 4,
      AireAcondicionado: true,
      Descripcion: "Clásico sedán confiable y económico.",
      Imagen: "https://res.cloudinary.com/djsjhiene/image/upload/v1760917293/Chevrolet_weeaqs.jpg"
    }
  ];

  const listaAutos = autos.length > 0 ? autos : autosPrueba;

  const abrirModal = (auto = null) => {
    setAutoActual(auto);
    if (auto) {
      form.setFieldsValue({
        Marca: auto.Marca || '',
        Modelo: auto.Modelo || '',
        Placa: auto.Placa || '',
        Anio: auto.Anio || '',
        PrecioPorDia: auto.PrecioPorDia || '',
      });
    } else {
      form.resetFields();
    }
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setAutoActual(null);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const payload = { ...autoActual, ...values };
      if (autoActual) {
        await onEditar(autoActual.IdAuto, payload);
        message.success('Auto actualizado correctamente');
      } else {
        await onCrear(payload);
        message.success('Auto creado correctamente');
      }
      cerrarModal();
    } catch {
      message.error('Error al guardar el auto. Revisa los campos.');
    }
  };

  const handleEliminar = (auto) => {
    confirm({
      title: '¿Estás seguro de eliminar este auto?',
      icon: <ExclamationCircleOutlined />,
      content: `${auto.Marca} ${auto.Modelo} - Placa: ${auto.Placa}`,
      okText: 'Sí',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        onEliminar(auto.IdAuto);
        message.success('Auto eliminado correctamente');
      },
    });
  };

  const verDetalles = (auto) => {
    setAutoActual(auto);
    setDetallesVisible(true);
  };

  const cerrarDetalles = () => {
    setDetallesVisible(false);
    setAutoActual(null);
  };

  if (loading) return <p>Cargando autos...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error?.mensaje || error}</p>;

  return (
    <div className="autos-container">
      <div className="autos-header">
        <Button type="primary" onClick={() => abrirModal()}>Crear Auto</Button>
      </div>

      <Row gutter={[16, 16]} className="autos-row">
        {listaAutos.map((auto) => (
          <Col key={auto.IdAuto} xs={24} sm={12} md={8}>
            <Card
              className="autos-card"
              cover={<img alt={auto.Marca} src={auto.Imagen} className="auto-img" />}
              title={`${auto.Marca} ${auto.Modelo}`}
              bordered
              actions={[
                <Button type="link" onClick={() => abrirModal(auto)}>Editar</Button>,
                <Button type="link" danger onClick={() => handleEliminar(auto)}>Eliminar</Button>,
                <Button type="link" onClick={() => verDetalles(auto)}>Ver más detalles</Button>
              ]}
            >
              <p><strong>Año:</strong> {auto.Anio}</p>
              <p><strong>Precio por día:</strong> ${auto.PrecioPorDia}</p>
              <p>
                <strong>Disponible:</strong>{' '}
                {auto.Disponible ? <Tag color="green">Sí</Tag> : <Tag color="red">No</Tag>}
              </p>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal de Crear / Editar */}
      <Modal
        title={autoActual ? 'Editar Auto' : 'Crear Auto'}
        visible={modalVisible}
        onOk={handleSubmit}
        onCancel={cerrarModal}
        okText="Guardar"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="Marca" label="Marca" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="Modelo" label="Modelo" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="Placa" label="Placa" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="Anio" label="Año" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="PrecioPorDia" label="Precio por día" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal de Detalles */}
      <Modal
        title={`Detalles de ${autoActual?.Marca || ''} ${autoActual?.Modelo || ''}`}
        visible={detallesVisible}
        onCancel={cerrarDetalles}
        footer={[
          <Button key="close" onClick={cerrarDetalles}>Cerrar</Button>
        ]}
      >
        {autoActual && (
          <div className="detalles-auto">
            <img src={autoActual.Imagen} alt={autoActual.Marca} className="detalle-img" />
            <p><strong>Marca:</strong> {autoActual.Marca}</p>
            <p><strong>Modelo:</strong> {autoActual.Modelo}</p>
            <p><strong>Placa:</strong> {autoActual.Placa}</p>
            <p><strong>Descripción:</strong> {autoActual.Descripcion}</p>
            <p><strong>Año:</strong> {autoActual.Anio}</p>
            <p><strong>Precio por día:</strong> ${autoActual.PrecioPorDia}</p>
            <p><strong>Caja de cambios:</strong> {autoActual.CajaCambios}</p>
            <p><strong>Puertas:</strong> {autoActual.CantidadPuertas}</p>
            <p><strong>Aire acondicionado:</strong> {autoActual.AireAcondicionado ? 'Sí' : 'No'}</p>
            <p><strong>Categoría:</strong> {autoActual.Categoria}</p>
            <p><strong>Disponible:</strong> {autoActual.Disponible ? 'Sí' : 'No'}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AutosView;

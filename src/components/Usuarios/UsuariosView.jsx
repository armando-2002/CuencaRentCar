import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, message } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

const { Option } = Select;
const { confirm } = Modal;

const UsuariosView = ({ usuarios, loading, error, onCrear, onEditar, onEliminar }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [usuarioActual, setUsuarioActual] = useState(null);

  const [form] = Form.useForm();

  const abrirModal = (usuario = null) => {
    setUsuarioActual(usuario);
    if (usuario) {
      form.setFieldsValue({
        Nombres: usuario.Nombres,
        Apellidos: usuario.Apellidos,
        Cedula: usuario.Cedula,
        Email: usuario.Email,
        Rol: usuario.Rol || 'Cliente',
        Clave: usuario.Clave || '',
      });
    } else {
      form.resetFields();
      form.setFieldsValue({ Rol: 'Cliente', Clave: '1234' });
    }
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setUsuarioActual(null);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      
      if (usuarioActual) {
        // Editar
        const payload = {
          IdUsuario: usuarioActual.IdUsuario,
          ...values,
        };
        await onEditar(payload);
        message.success('Usuario actualizado correctamente');
      } else {
        // Crear
        await onCrear(values);
        message.success('Usuario creado correctamente');
      }
      
      cerrarModal();
    } catch (err) {
      console.error('Error:', err);
      message.error('Error al guardar el usuario. Revisa los campos.');
    }
  };

  const handleEliminar = (usuario) => {
    confirm({
      title: '¿Estás seguro de eliminar este usuario?',
      icon: <ExclamationCircleOutlined />,
      content: `Usuario: ${usuario.Nombres} ${usuario.Apellidos}`,
      okText: 'Sí',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        onEliminar(usuario.IdUsuario);
        message.success('Usuario eliminado correctamente');
      },
    });
  };

  const columnas = [
    { title: 'ID', dataIndex: 'IdUsuario', key: 'id' },
    { title: 'Nombre', dataIndex: 'Nombres', key: 'nombre' },
    { title: 'Apellidos', dataIndex: 'Apellidos', key: 'apellidos' },
    { title: 'Cédula', dataIndex: 'Cedula', key: 'cedula' },
    { title: 'Email', dataIndex: 'Email', key: 'email' },
    { title: 'Rol', dataIndex: 'Rol', key: 'rol' },
    { 
      title: 'Fecha Registro', 
      dataIndex: 'FechaRegistro', 
      key: 'fecha',
      render: (fecha) => fecha ? new Date(fecha).toLocaleDateString() : '-'
    },
    {
      title: 'Acciones',
      key: 'acciones',
      render: (_, usuario) => (
        <>
          <Button type="primary" onClick={() => abrirModal(usuario)}>
            Editar
          </Button>
          <Button
            type="danger"
            onClick={() => handleEliminar(usuario)}
            style={{ marginLeft: 8 }}
          >
            Eliminar
          </Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      {error && <div style={{ color: 'red', marginBottom: 16 }}>Error: {error}</div>}
      <Button type="primary" onClick={() => abrirModal()} style={{ marginBottom: 16 }}>
        Crear Usuario
      </Button>
      <Table
        columns={columnas}
        dataSource={usuarios}
        rowKey={(usuario) => usuario.IdUsuario}
        loading={loading}
        locale={{ emptyText: 'No hay usuarios registrados' }}
      />

      <Modal
        title={usuarioActual ? 'Editar Usuario' : 'Crear Usuario'}
        visible={modalVisible}
        onOk={handleSubmit}
        onCancel={cerrarModal}
        okText="Guardar"
        cancelText="Cancelar"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="Nombres"
            label="Nombres"
            rules={[{ required: true, message: 'Ingrese los nombres' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="Apellidos"
            label="Apellidos"
            rules={[{ required: true, message: 'Ingrese los apellidos' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="Cedula"
            label="Cédula"
            rules={[{ required: true, message: 'Ingrese la cédula' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="Email"
            label="Email"
            rules={[{ required: true, message: 'Ingrese el email', type: 'email' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="Rol"
            label="Rol"
            rules={[{ required: true, message: 'Seleccione un rol' }]}
          >
            <Select>
              <Option value="Cliente">Cliente</Option>
              <Option value="Administrador">Administrador</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="Clave"
            label="Clave"
            rules={[{ required: true, message: 'Ingrese la clave' }]}
          >
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UsuariosView;
import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, message } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

const { Option } = Select;

const UsuariosView = ({ usuarios, loading, error, onCrear, onEditar, onEliminar }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalEliminarVisible, setModalEliminarVisible] = useState(false);
  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
  const [eliminandoUsuario, setEliminandoUsuario] = useState(false);
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [form] = Form.useForm();
  const [successMessage, setSuccessMessage] = useState('');


  const mapRoles = {
    1: 'Administrador',
    2: 'Cliente',
  };


  const mapRolesInverso = {
    'Administrador': 1,
    'Cliente': 2,
  };

  const abrirModal = (usuario = null) => {
    setUsuarioActual(usuario);
    if (usuario) {
      const rolNombre = mapRoles[usuario.IdRol] || 'Cliente';
      form.setFieldsValue({
        Nombres: usuario.Nombres,
        Apellidos: usuario.Apellidos,
        Email: usuario.Email,
        Telefono: usuario.Telefono || '',
        Direccion: usuario.Direccion || '',
        Rol: rolNombre,
        Clave: '', 
      });
    } else {
      form.resetFields();
      form.setFieldsValue({ 
        Rol: 'Cliente', 
        Clave: '',
        Telefono: '',
        Direccion: ''
      });
    }
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setUsuarioActual(null);
    setSubmitLoading(false);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitLoading(true);

      const IdRol = mapRolesInverso[values.Rol];

      const datosUsuario = {
        Nombres: values.Nombres,
        Apellidos: values.Apellidos,
        Email: values.Email,
        Telefono: values.Telefono,
        Direccion: values.Direccion,
        IdRol: IdRol,
        Estado: usuarioActual ? usuarioActual.Estado : true,
        Password: values.Clave,
      };

      if (usuarioActual) {
        datosUsuario.IdUsuario = usuarioActual.IdUsuario;
      }

      if (usuarioActual) {
        await onEditar(datosUsuario);
        message.success('Usuario actualizado correctamente');
      } else {
        await onCrear(datosUsuario);
        message.success('Usuario creado correctamente');
      }

      cerrarModal();
    } catch (err) {
      console.error(err);
      message.error('Error al guardar el usuario');
    } finally {
      setSubmitLoading(false);
    }
  };


  const abrirModalEliminar = (usuario) => {
    setUsuarioAEliminar(usuario);
    setModalEliminarVisible(true);
  };

  const confirmarEliminar = async () => {
    if (!usuarioAEliminar) return;
    const idUsuario = parseInt(usuarioAEliminar.IdUsuario, 10);
    if (isNaN(idUsuario) || idUsuario === 0) {
      message.error('Error: ID de usuario inválido');
      return;
    }
    
    setEliminandoUsuario(true);
    
    try {
      const resultado = await onEliminar(idUsuario);  
      if (resultado !== false) {
        message.success('Usuario desactivado correctamente');
        setModalEliminarVisible(false);
        setUsuarioAEliminar(null);
      } else {
        message.error('No se pudo desactivar el usuario');
      }
    } catch (err) {
      console.error('Error al desactivar:', err);
      message.error('Error al desactivar el usuario: ' + (err.message || 'Error desconocido'));
    } finally {
      setEliminandoUsuario(false);
    }
  };

  // Función para cancelar eliminación
  const cancelarEliminar = () => {
    setModalEliminarVisible(false);
    setUsuarioAEliminar(null);
  };

  const columnas = [
    { title: 'ID', dataIndex: 'IdUsuario', key: 'id' },
    { title: 'Nombres', dataIndex: 'Nombres', key: 'nombre' },
    { title: 'Apellidos', dataIndex: 'Apellidos', key: 'apellidos' },
    { title: 'Email', dataIndex: 'Email', key: 'email' },
    { title: 'Teléfono', dataIndex: 'Telefono', key: 'telefono' },
    { title: 'Dirección', dataIndex: 'Direccion', key: 'direccion' },
    { 
      title: 'Rol', 
      dataIndex: 'IdRol', 
      key: 'rol',
      render: (idRol) => mapRoles[idRol] || `Rol ${idRol}`
    },
    { 
      title: 'Estado', 
      dataIndex: 'Estado', 
      key: 'estado',
      render: (estado) => estado === 'true' || estado === true ? 'Activo' : 'Inactivo'
    },
    { 
      title: 'Fecha Registro', 
      dataIndex: 'FechaRegistro', 
      key: 'fecha',
      render: (fecha) => {
        if (!fecha) return '-';
        const timestamp = Date.parse(fecha);
        if (isNaN(timestamp)) {
          return '-';
        }
        return new Date(timestamp).toLocaleString();
      }
    },
    {
      title: 'Acciones',
      key: 'acciones',
      render: (_, usuario) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button 
            type="primary" 
            onClick={() => abrirModal(usuario)}
          >
            Editar
          </Button>
          <Button
            danger
            onClick={() => {
              abrirModalEliminar(usuario);
            }}
          >
            Eliminar
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <h2>Lista de Usuarios</h2>

      {successMessage && (
        <div style={{ color: 'green', marginBottom: 16 }}>
          {successMessage}
        </div>
      )}
      {error && (
        <div style={{ color: 'red', marginBottom: 16 }}>
          Error: {error}
        </div>
      )}

      <Button type="primary" onClick={() => abrirModal()} style={{ marginBottom: 16 }}>
        Crear Usuario
      </Button>

      <Table
        columns={columnas}
        dataSource={usuarios}
        rowKey={(usuario) => usuario.IdUsuario}
        loading={loading}
        locale={{ emptyText: 'No hay usuarios registrados' }}
        scroll={{ x: 1200 }}
      />

      {/* Modal para crear/editar usuario */}
      <Modal
        title={usuarioActual ? 'Editar Usuario' : 'Crear Usuario'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={cerrarModal}
        okText="Guardar"
        cancelText="Cancelar"
        confirmLoading={submitLoading}
        width={600}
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
            name="Email"
            label="Email"
            rules={[{ required: true, message: 'Ingrese el email', type: 'email' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="Telefono" label="Teléfono">
            <Input />
          </Form.Item>
          <Form.Item name="Direccion" label="Dirección">
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item
            name="Rol"
            label="Rol"
            rules={[{ required: true, message: 'Seleccione un rol' }]}
          >
            <Select>
              <Option value="Administrador">Administrador</Option>
              <Option value="Cliente">Cliente</Option>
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

      <Modal
        title="Confirmar Desactivación"
        open={modalEliminarVisible}
        onOk={confirmarEliminar}
        onCancel={cancelarEliminar}
        okText="Sí, desactivar"
        cancelText="Cancelar"
        confirmLoading={eliminandoUsuario}
        okButtonProps={{ danger: true }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ExclamationCircleOutlined style={{ fontSize: '24px', color: '#ff4d4f' }} />
          <div>
            <p style={{ margin: 0, fontWeight: 'bold' }}>
              ¿Estás seguro de desactivar este usuario?
            </p>
            {usuarioAEliminar && (
              <p style={{ margin: '8px 0 0 0' }}>
                Se desactivará a <strong>{usuarioAEliminar.Nombres} {usuarioAEliminar.Apellidos}</strong>
                <br />
                Email: {usuarioAEliminar.Email}
              </p>
            )}
            <p style={{ margin: '8px 0 0 0', color: '#666' }}>
              El usuario no podrá iniciar sesión, pero sus datos se conservarán.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default UsuariosView;
// src/pages/Register/RegisterView.jsx
import React from 'react';
import { Form, Input, Button, Card, Typography, Divider, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  PhoneOutlined,
  HomeOutlined
} from '@ant-design/icons';
import './Register.css';

const { Title, Text, Link } = Typography;

const RegisterView = ({ onRegister }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = (values) => {
    if (values.password !== values.confirmPassword) {
      message.error('Las contraseñas no coinciden');
      return;
    }
    onRegister(values);
  };

  return (
    <div className="register-container">
      <Card className="register-card" bordered={false}>
        <Title level={2} className="register-title">Crear Cuenta</Title>
        <Text className="register-subtitle">
          Completa los datos para registrarte
        </Text>

        <Form
          form={form}
          layout="vertical"
          size="large"
          onFinish={onFinish}
          className="register-form"
        >
          <Form.Item
            name="nombres"
            label="Nombres"
            rules={[{ required: true, message: 'Por favor ingresa tus nombres' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Ej: Juan Carlos" />
          </Form.Item>

          <Form.Item
            name="apellidos"
            label="Apellidos"
            rules={[{ required: true, message: 'Por favor ingresa tus apellidos' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Ej: Pérez López" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Correo Electrónico"
            rules={[
              { required: true, message: 'Por favor ingresa tu correo electrónico' },
              { type: 'email', message: 'Correo inválido' },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="correo@ejemplo.com" />
          </Form.Item>

          <Form.Item
            name="telefono"
            label="Teléfono"
            rules={[
              { required: true, message: 'Por favor ingresa tu teléfono' },
              { pattern: /^[0-9]{7,10}$/, message: 'Teléfono inválido' },
            ]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="0991234567" />
          </Form.Item>

          <Form.Item
            name="direccion"
            label="Dirección"
            rules={[{ required: true, message: 'Por favor ingresa tu dirección' }]}
          >
            <Input prefix={<HomeOutlined />} placeholder="Calle principal y secundaria" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Contraseña"
            rules={[{ required: true, message: 'Por favor ingresa tu contraseña' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Contraseña segura" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirmar Contraseña"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Por favor confirma tu contraseña' },
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Repite tu contraseña" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block className="register-button">
            Registrarme
          </Button>

          <Divider />
          <Text>
            ¿Ya tienes cuenta?{' '}
            <Link onClick={() => navigate('/login')}>Inicia sesión</Link>
          </Text>
        </Form>
      </Card>
    </div>
  );
};

export default RegisterView;

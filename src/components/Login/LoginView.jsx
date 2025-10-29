import React from 'react';
import './Login.css';
import { Form, Input, Button, Card, Typography, Divider, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

const { Title, Text, Link } = Typography;

const LoginView = ({ loading, error, onLogin, onNavigateRegister }) => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    onLogin(values.email, values.password, values.rememberMe);
  };

  return (
    <div className="login-container">
      <Card className="login-card" bordered={false}>
        <div className="login-header">
          <Title level={2} className="login-title">Iniciar Sesión</Title>
          <Text className="login-subtitle">Ingresa tus credenciales para continuar</Text>
        </div>

        <Form
          form={form}
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          className="login-form"
          initialValues={{ rememberMe: true }}
        >
          <Form.Item
            name="email"
            label="Correo Electrónico"
            rules={[
              { required: true, message: 'Por favor ingresa tu correo electrónico' },
              { type: 'email', message: 'Por favor ingresa un correo válido' },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="correo@ejemplo.com" autoComplete="email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Contraseña"
            rules={[
              { required: true, message: 'Por favor ingresa tu contraseña' },
              { min: 6, message: 'La contraseña debe tener al menos 6 caracteres' },
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Tu contraseña" autoComplete="current-password" />
          </Form.Item>

          <Form.Item name="rememberMe" valuePropName="checked" style={{ marginBottom: '12px' }}>
            <Checkbox>Recordar mi sesión</Checkbox>
          </Form.Item>
          {error && (
            <div style={{ marginBottom: 16, color: 'red', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Iniciar Sesión
            </Button>
          </Form.Item>
        </Form>

        <Divider />

        <div className="register-section">
          <Text>¿No tienes una cuenta?{' '}
            <Link onClick={onNavigateRegister} strong>Créala aquí</Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default LoginView;

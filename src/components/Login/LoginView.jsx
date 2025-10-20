import React from 'react';
import './Login.css'; // Importa el CSS
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, Divider } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

const { Title, Text, Link } = Typography;

const LoginView = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log('Credenciales ingresadas:', values);
    // Aquí irá la lógica de autenticación cuando conectes la API
    
    // Redirige a cualquier página con Navbar (dashboard, usuarios, autos, etc.)
    navigate('/home');
  };

  const handleRegistro = () => {
    console.log('Ir a página de registro');
    navigate('/registro');
  };

  return (
    <div className="login-container">
      <Card className="login-card" bordered={false}>
        <div className="login-header">
          <Title level={2} className="login-title">
            Iniciar Sesión
          </Title>
          <Text className="login-subtitle">Ingresa tus credenciales para continuar</Text>
        </div>

        <Form
          form={form}
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          className="login-form"
        >
          <Form.Item
            name="email"
            label="Correo Electrónico"
            className="form-item"
            rules={[
              {
                required: true,
                message: 'Por favor ingresa tu correo electrónico',
              },
              {
                type: 'email',
                message: 'Por favor ingresa un correo válido',
              },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              className="form-input"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Contraseña"
            className="form-item"
            rules={[
              {
                required: true,
                message: 'Por favor ingresa tu contraseña',
              },
              {
                min: 6,
                message: 'La contraseña debe tener al menos 6 caracteres',
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Tu contraseña"
              autoComplete="current-password"
              className="form-input password-input"
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: '12px' }}>
            <Link className="forgot-password">
              ¿Olvidaste tu contraseña?
            </Link>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              className="login-button"
            >
              Iniciar Sesión
            </Button>
          </Form.Item>
        </Form>

        <Divider className="login-divider" />

        <div className="register-section">
          <Text className="register-text">
            ¿No tienes una cuenta?{' '}
            <Link onClick={handleRegistro} className="register-link" strong>
              Créala aquí
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default LoginView;
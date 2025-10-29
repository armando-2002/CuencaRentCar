import React from 'react';
import { Menu, Layout, Button } from 'antd';
import { 
  HomeOutlined, 
  UserOutlined, 
  CarOutlined,
  ShoppingCartOutlined, 
  CalendarOutlined,
  LogoutOutlined,
  SettingOutlined 
} from '@ant-design/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { isAdmin } from '../services/auth';

const { Header } = Layout;

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userIsAdmin = isAdmin(); 

  const selectedKey = (() => {
    if (location.pathname.startsWith('/autos')) return 'autos';
    if (location.pathname.startsWith('/home')) return 'Home';
    if (location.pathname.startsWith('/usuarios')) return 'usuarios';
    if (location.pathname.startsWith('/reservas')) return 'reservas';
    if (location.pathname.startsWith('/carrito')) return 'carrito';
    if (location.pathname.startsWith('/otros')) return 'otros';
    return 'inicio';
  })();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('rememberMe');
    navigate('/login');
  };

  return (
    <Header className="navbar-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div className="navbar-logo">
          <img src="/logos/logo.png" alt="MiApp Logo" />
          <span>Cuenca Renta Car</span>
        </div>
        
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          className="navbar-menu"
        >
          <Menu.Item key="Home" icon={<HomeOutlined />}>
            <Link to="/home">Inicio</Link>
          </Menu.Item>
          
          <Menu.Item key="autos" icon={<CarOutlined />}>
            <Link to="/autos">Autos</Link>
          </Menu.Item>
          <Menu.Item key="carrito" icon={<ShoppingCartOutlined />}>
            <Link to="/carrito">Carrito</Link>
          </Menu.Item>
          
          <Menu.Item key="reservas" icon={<CalendarOutlined />}>
            <Link to="/reservas">Reservas</Link>
          </Menu.Item>
          {userIsAdmin && (
            <Menu.Item key="usuarios" icon={<UserOutlined />}>
              <Link to="/usuarios">Usuarios</Link>
            </Menu.Item>
          )}
        </Menu>
      </div>

      <Button 
        type="primary" 
        icon={<LogoutOutlined />}
        onClick={handleLogout}
        style={{ marginLeft: 'auto' }}
      >
        Cerrar Sesión
      </Button>
    </Header>
  );
};

export default Navbar;
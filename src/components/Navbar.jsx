import React from 'react';
import { Menu, Layout } from 'antd';
import { HomeOutlined, UserOutlined, CarOutlined ,ShoppingCartOutlined, CalendarOutlined } from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';

const { Header } = Layout;

const Navbar = () => {
  const location = useLocation();

  const selectedKey = (() => {
    if (location.pathname.startsWith('/autos')) return 'autos';
    if (location.pathname.startsWith('/home')) return 'Home';
    if (location.pathname.startsWith('/usuarios')) return 'usuarios';
    if (location.pathname.startsWith('/reservas')) return 'reservas';
    if (location.pathname.startsWith('/carrito')) return 'carrito';
    return 'inicio';
  })();

  return (
    <Header className="navbar-header">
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
          <Link to="/">Inicio</Link>
        </Menu.Item>
        <Menu.Item key="autos" icon={<CarOutlined />}>
          <Link to="/autos">Autos</Link>
        </Menu.Item>

        <Menu.Item key="reservas" icon={<CalendarOutlined />}>
          <Link to="/reservas">Reservas</Link>
        </Menu.Item>
        <Menu.Item key="usuarios" icon={<UserOutlined />}>
          <Link to="/usuarios">Usuarios</Link>
        </Menu.Item>
        <Menu.Item key="carrito" icon={<ShoppingCartOutlined />}>
          <Link to="/carrito">Carrito</Link>
        </Menu.Item>
      </Menu>
    </Header>
  );
};

export default Navbar;

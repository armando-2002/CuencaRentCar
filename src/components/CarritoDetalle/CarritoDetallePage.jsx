import React, { useEffect, useState } from 'react';
import { Layout } from 'antd';
import CarritoDetalleView from './CarritoDetalleView';
import { getCurrentUser } from '../../services/auth';
const { Content } = Layout;

const CarritoDetallePage = () => {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const userData = getCurrentUser();
    if (userData) {
      setUsuario(userData);
    }
  }, []);

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Content style={{ padding: '40px' }}>
        <CarritoDetalleView usuario={usuario} />
      </Content>
    </Layout>
  );
};

export default CarritoDetallePage;

import React, { useEffect, useState } from 'react';
import AutosView from './AutosView';
import AutosService from '../../services/autosService';
import CarritoDetalleService from '../../services/carritoDetalleService';
import { message, Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { getCarritoId } from '../../services/auth'; 

const autosService = new AutosService();
const carritoService = new CarritoDetalleService(); 

const AutosPage = () => {
  const [autos, setAutos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState(null);

  const cargarAutos = async () => {
    setLoading(true);
    setError(null);
    try {
      const datos = await autosService.obtenerVehiculos();
      console.log("Respuesta del servicio de autos:", datos);
      setAutos(datos);
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los vehículos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarAutos();
  }, []);
  const handleAgregarAlCarrito = async (idVehiculo, dias, subtotal) => {
    const carritoId = getCarritoId();
    
    if (!carritoId) {
      message.error('No se encontró tu carrito. Por favor, inicia sesión nuevamente.');
      return false;
    }

    try {
      setProcesando(true);
      console.log('🛒 Agregando al carrito:', { carritoId, idVehiculo, dias, subtotal });
      
      const resultado = await carritoService.AgregarAlCarrito(carritoId, idVehiculo, dias, subtotal);
      
      if (resultado) {
        return true;
      } else {
        return false;
      }
    } catch (err) {
      console.error('Error agregando al carrito:', err);
      message.error('Error al agregar al carrito');
      return false;
    } finally {
      setProcesando(false);
    }
  };

  const handleCrear = async (auto) => {
    try {
      setProcesando(true);
      const payload = {
        ...auto,
        Estado: auto.Estado ?? "Disponible",
        PrecioDia: parseFloat(auto.PrecioDia) || 0
      };
      const resultado = await autosService.crearVehiculo(payload);
      if (resultado) {
        await cargarAutos();
        message.success('Vehículo creado');
        return true;
      } else {
        message.error('Error creando vehículo');
        return false;
      }
    } catch (err) {
      console.error(err);
      message.error('Error creando vehículo');
      return false;
    } finally {
      setProcesando(false);
    }
  };

  const handleEditar = async (id, auto) => {
    try {
      setProcesando(true);
      const payload = {
        IdVehiculo: id,
        ...auto,
        Estado: auto.Estado ?? "Disponible",
        PrecioDia: parseFloat(auto.PrecioDia) || 0
      };
      const resultado = await autosService.actualizarVehiculo(payload);
      if (resultado) {
        setAutos(prevAutos => prevAutos.map(a => a.IdVehiculo === id ? { ...a, ...auto } : a));
        message.success('Vehículo actualizado');
        return true;
      } else {
        message.error('Error actualizando vehículo');
        return false;
      }
    } catch (err) {
      console.error(err);
      message.error('Error actualizando vehículo');
      return false;
    } finally {
      setProcesando(false);
    }
  };

  const handleEliminar = async (id) => {
    try {
      setProcesando(true);
      const resultado = await autosService.eliminarVehiculo(id);
      if (resultado) {
        setAutos(prevAutos => prevAutos.filter(a => a.IdVehiculo !== id));
        message.success('Vehículo eliminado');
        return true;
      } else {
        message.error('Error eliminando vehículo');
        return false;
      }
    } catch (err) {
      console.error(err);
      message.error('Error eliminando vehículo');
      return false;
    } finally {
      setProcesando(false);
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AutosView
        autos={autos}
        loading={loading}
        error={error}
        onCrear={handleCrear}
        onEditar={handleEditar}
        onEliminar={handleEliminar}
        onAgregarAlCarrito={handleAgregarAlCarrito}
      />
      
      {procesando && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.45)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999,
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            textAlign: 'center',
            backgroundColor: 'white',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
          }}>
            <Spin 
              indicator={<LoadingOutlined style={{ fontSize: 48, color: '#1890ff' }} spin />} 
            />
            <p style={{ marginTop: '16px', fontSize: '16px', color: '#666' }}>
              Procesando...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutosPage;
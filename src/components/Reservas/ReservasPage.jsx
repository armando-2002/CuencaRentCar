import React, { useEffect, useState } from 'react';
import ReservasView from './ReservasView';
import ReservasService from '../../services/reservasService';
import AutosService from '../../services/autosService';
import PagosService from '../../services/pagosService';
import { message, Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { getCurrentUser } from '../../services/auth';

const reservasService = new ReservasService();
const autosService = new AutosService();
const pagosService = new PagosService();

const ReservasPage = () => {
  const [reservas, setReservas] = useState([]);
  const [vehiculos, setVehiculos] = useState({});
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const userData = getCurrentUser();
    
    if (userData) {
      setUsuario(userData);
    } else {
      message.warning('Usuario no identificado.');
    }
  }, []);

  useEffect(() => {
    
    if (usuario && usuario.userId) {
      cargarReservas();
    } else {
      console.log('⏳ Esperando usuario...');
    }
  }, [usuario]);

  const cargarReservas = async () => {
    console.log('🚀 cargarReservas INICIO');
    
    if (!usuario || !usuario.userId) {
      console.log('❌ No hay usuario en cargarReservas');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const todasReservas = await reservasService.ObtenerReservas();
      
      const todosVehiculos = await autosService.obtenerVehiculos();

      const vehiculosMap = {};
      todosVehiculos.forEach(v => {
        vehiculosMap[v.IdVehiculo] = v;
      });
      setVehiculos(vehiculosMap);

      const reservasUsuario = todasReservas.filter(
        (reserva) => {
          return String(reserva.IdUsuario) === String(usuario.userId);
        }
      );

      setReservas(reservasUsuario);

      if (reservasUsuario.length === 0) {
        message.info('No tienes reservas registradas');
      } else {
        message.success(`Se cargaron ${reservasUsuario.length} reserva(s)`);
      }
    } catch (err) {
      console.error('❌ Error en cargarReservas:', err);
      setError('No se pudieron cargar las reservas.');
      message.error('Error al cargar las reservas.');
    } finally {
      setLoading(false);
    }
  };

  const handlePagar = async (pagoData, idReserva, idVehiculo) => {
    try {
      setProcesando(true);
      
      // 1. Crear el pago
      const resultadoPago = await pagosService.CrearPago(pagoData);
      
      if (!resultadoPago) {
        message.error('Error al procesar el pago');
        return false;
      }

      const reservaActual = await reservasService.ObtenerReservaPorId(idReserva);
      
      if (!reservaActual) {
        message.error('No se pudo obtener la reserva');
        return false;
      }
const reservaActualizada = {
  IdReserva: Number(reservaActual.IdReserva),
  IdUsuario: Number(reservaActual.IdUsuario),
  IdVehiculo: Number(reservaActual.IdVehiculo),
  IdHotel: Number(reservaActual.IdHotel),
  PickupOffice: Number(reservaActual.PickupOffice),
  DropoffOffice: Number(reservaActual.DropoffOffice),
  PickupAt: reservaActual.PickupAt,
  DropoffAt: reservaActual.DropoffAt,
  DriverAge: Number(reservaActual.DriverAge),
  Estado: 'Completada', 
  Total: parseFloat(reservaActual.Total)
};

const resultadoReserva = await reservasService.ActualizarReserva(reservaActualizada);
      const vehiculoActual = await autosService.obtenerVehiculoPorId(idVehiculo);
      
      if (!vehiculoActual) {
        message.warning('No se pudo actualizar la disponibilidad del vehículo');
      } else {

        const vehiculoActualizado = {
          ...vehiculoActual,
          Disponibilidad: false
        };
        
        const resultadoVehiculo = await autosService.actualizarVehiculo(vehiculoActualizado);

      }

      message.success('Pago procesado exitosamente. Reserva completada y vehículo marcado como no disponible.');

      await cargarReservas();
      return true;
      
    } catch (err) {
      console.error('Error procesando pago:', err);
      message.error('Error al procesar el pago');
      return false;
    } finally {
      setProcesando(false);
    }
  };


  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#f5f5f5' }}>
      <ReservasView
        reservas={reservas}
        vehiculos={vehiculos}
        loading={loading}
        error={error}
        onPagar={handlePagar}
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
              Procesando pago...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReservasPage;
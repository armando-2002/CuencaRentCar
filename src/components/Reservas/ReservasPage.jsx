import React, { useState } from 'react';
import ReservasView from './ReservasView';
import moment from 'moment';

const ReservasPage = () => {
  // Mapa de usuarios simulados
  const usuarios = {
    101: { nombre: 'Juan', apellido: 'Pérez' },
    102: { nombre: 'María', apellido: 'Gómez' },
    103: { nombre: 'Carlos', apellido: 'Ramírez' },
  };

  // Datos de ejemplo para probar
  const [reservas, setReservas] = useState([
    {
      IdReserva: 1,
      IdUsuario: 101,
      FechaReserva: moment().subtract(2, 'days').format('YYYY-MM-DD'),
      Estado: 'Confirmada',
      MetodoPago: 'Tarjeta',
      Total: 120.50,
      IdDescuento: null,
    },
    {
      IdReserva: 2,
      IdUsuario: 102,
      FechaReserva: moment().subtract(1, 'days').format('YYYY-MM-DD'),
      Estado: 'Pendiente',
      MetodoPago: 'Efectivo',
      Total: 200,
      IdDescuento: 5,
    },
    {
      IdReserva: 3,
      IdUsuario: 103,
      FechaReserva: moment().format('YYYY-MM-DD'),
      Estado: 'Cancelada',
      MetodoPago: 'Transferencia',
      Total: 150,
      IdDescuento: null,
    },
  ]);

  // Funciones simuladas de CRUD
  const handleCrear = (reserva) => {
    const nueva = { ...reserva, IdReserva: reservas.length + 1 };
    setReservas([...reservas, nueva]);
  };

  const handleEditar = (id, reservaActualizada) => {
    const nuevasReservas = reservas.map((r) =>
      r.IdReserva === id ? { ...r, ...reservaActualizada } : r
    );
    setReservas(nuevasReservas);
  };

  const handleEliminar = (id) => {
    const nuevasReservas = reservas.filter((r) => r.IdReserva !== id);
    setReservas(nuevasReservas);
  };

  // Transformar reservas para mostrar nombre completo
  const reservasConNombres = reservas.map((r) => ({
    ...r,
    NombreUsuario: usuarios[r.IdUsuario]
      ? `${usuarios[r.IdUsuario].nombre} ${usuarios[r.IdUsuario].apellido}`
      : 'Usuario desconocido',
  }));

  return (
    <ReservasView
      reservas={reservasConNombres}
      loading={false}
      error={null}
      onCrear={handleCrear}
      onEditar={handleEditar}
      onEliminar={handleEliminar}
    />
  );
};

export default ReservasPage;

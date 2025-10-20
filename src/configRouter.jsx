import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import UsuariosPage from './components/Usuarios/UsuariosPage';
import AutosPage from './components/Autos/AutosPage';
import LoginPage from './components/Login/LoginPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ReservasPage from './components/Reservas/ReservasPage';
import HomePage from './components/Home/HomePage';

// Layout para páginas con Navbar y Footer
const MainLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="app-content">
        {children}
      </div>
      <Footer />
    </div>
  );
};

const ConfigRouter = () => {
  return (
    <Router>
      <Routes>
        {/* Ruta de Login SIN Navbar */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Rutas CON Navbar y Footer */}
        <Route path="/usuarios" element={
          <MainLayout>
            <UsuariosPage />
          </MainLayout>
        } />
        
        <Route path="/autos" element={
          <MainLayout>
            <AutosPage />
          </MainLayout>
        } />
        
        <Route path="/reservas" element={
          <MainLayout>
            <ReservasPage />
          </MainLayout>
        } />
        
        <Route path="/home" element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        } />
        
        {/* Redirigir la raíz al login */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        
        {/* Cualquier otra ruta redirige al login */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
};

export default ConfigRouter;
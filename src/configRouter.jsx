import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import UsuariosPage from './components/Usuarios/UsuariosPage';
import AutosPage from './components/Autos/AutosPage';
import LoginPage from './components/Login/LoginPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ReservasPage from './components/Reservas/ReservasPage';
import HomePage from './components/Home/HomePage';
import RegisterPage from './components/Register/RegisterPage';
import CarritoDetallePage from './components/CarritoDetalle/CarritoDetallePage';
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

const ProtectedRoute = ({ children }) => {
  const authData = JSON.parse(localStorage.getItem('auth') || '{}');
  const isAuthenticated = authData.isAuthenticated && 
    (Date.now() - authData.timestamp < authData.expiresIn);
  
  if (authData.isAuthenticated && !isAuthenticated) {
    console.log(' Sesión expirada, limpiando...');
    localStorage.removeItem('auth');
  }
  
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const RootRedirect = () => {
  const authData = JSON.parse(localStorage.getItem('auth') || '{}');
  const isAuthenticated = authData.isAuthenticated && 
    (Date.now() - authData.timestamp < authData.expiresIn);
  
  return isAuthenticated ? 
    <Navigate to="/home" replace /> : 
    <Navigate to="/login" replace />;
};

const ConfigRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} /> 
        <Route path="/usuarios" element={
          <ProtectedRoute>
            <MainLayout>
              <UsuariosPage />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/autos" element={
          <ProtectedRoute>
            <MainLayout>
              <AutosPage />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/reservas" element={
          <ProtectedRoute>
            <MainLayout>
              <ReservasPage />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/home" element={
          <ProtectedRoute>
            <MainLayout>
              <HomePage />
            </MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/carrito" element={
          <ProtectedRoute>
            <MainLayout>
              <CarritoDetallePage />
            </MainLayout>
          </ProtectedRoute>
        } /> 
        
        <Route path="/" element={<RootRedirect />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default ConfigRouter;
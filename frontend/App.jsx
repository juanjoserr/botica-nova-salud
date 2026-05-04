import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import Login from './src/pages/Login';
import Dashboard from './src/pages/Dashboard';
import Inventario from './src/pages/Inventario';
import Ventas from './src/pages/Ventas';
import Alertas from './src/pages/Alertas';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/" replace />;
};

function AppContent() {
  const { token } = useAuth();

  return (
    <Routes>
      <Route path="/" element={token ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/inventario" 
        element={
          <ProtectedRoute>
            <Inventario />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/ventas" 
        element={
          <ProtectedRoute>
            <Ventas />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/alertas" 
        element={
          <ProtectedRoute>
            <Alertas />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;

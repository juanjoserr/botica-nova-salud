import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { alertasAPI, productosAPI } from '../services/api';
import './Dashboard.css';

export default function Dashboard() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const [alertas, setAlertas] = useState([]);
  const [stats, setStats] = useState({ stock: 0, ventas: 0, alertas: 0 });

  useEffect(() => {
    cargarAlertas();
  }, []);

  const cargarAlertas = async () => {
    try {
      const resAlertas = await alertasAPI.obtenerAlertas();
      setAlertas(resAlertas.data.slice(0, 5));
      setStats({ ...stats, alertas: resAlertas.data.length });
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>📦 Botica Nova Salud</h1>
        <div className="user-info">
          <span>👤 {usuario?.nombre}</span>
          <button onClick={handleLogout} className="btn-logout">Salir</button>
        </div>
      </nav>

      <div className="container">
        <h2>Bienvenido, {usuario?.nombre}!</h2>

        <div className="stats-grid">
          <div className="stat-card" onClick={() => navigate('/inventario')}>
            <h3>📊 Inventario</h3>
            <p className="stat-number">Ver Productos</p>
          </div>
          <div className="stat-card" onClick={() => navigate('/ventas')}>
            <h3>💳 Ventas</h3>
            <p className="stat-number">Registrar Venta</p>
          </div>
          <div className="stat-card" onClick={() => navigate('/alertas')}>
            <h3>⚠️ Alertas</h3>
            <p className="stat-number">{stats.alertas} productos críticos</p>
          </div>
        </div>

        <div className="alerts-section">
          <h3>🔔 Últimas Alertas</h3>
          {alertas.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Stock</th>
                  <th>Mínimo</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {alertas.map((alerta) => (
                  <tr key={alerta.id}>
                    <td>{alerta.nombre}</td>
                    <td>{alerta.stock}</td>
                    <td>{alerta.stock_minimo}</td>
                    <td className={alerta.stock <= alerta.stock_minimo ? 'critical' : 'warning'}>
                      {alerta.stock <= alerta.stock_minimo ? '⛔ Crítico' : '⚠️ Bajo'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>✅ No hay alertas críticas</p>
          )}
        </div>
      </div>
    </div>
  );
}

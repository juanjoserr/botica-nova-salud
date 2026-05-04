import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { alertasAPI } from '../services/api';
import './Alertas.css';

export default function Alertas() {
  const navigate = useNavigate();
  const [alertasStock, setAlertasStock] = useState([]);
  const [alertasVencimiento, setAlertasVencimiento] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarAlertas();
    const interval = setInterval(cargarAlertas, 30000); // Actualizar cada 30 segundos
    return () => clearInterval(interval);
  }, []);

  const cargarAlertas = async () => {
    try {
      const [resStock, resVencimiento] = await Promise.all([
        alertasAPI.alertasStock(),
        alertasAPI.alertasVencimiento()
      ]);
      setAlertasStock(resStock.data);
      setAlertasVencimiento(resVencimiento.data);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="alertas">
      <button onClick={() => navigate('/dashboard')} className="btn-back">← Volver</button>

      <h1>⚠️ Panel de Alertas Críticas</h1>

      <div className="alertas-grid">
        {/* Alertas de Stock Bajo */}
        <div className="alerta-section">
          <h2>📦 Stock Bajo ({alertasStock.length})</h2>
          {alertasStock.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Producto</th>
                  <th>Stock Actual</th>
                  <th>Stock Mínimo</th>
                  <th>Déficit</th>
                </tr>
              </thead>
              <tbody>
                {alertasStock.map(alerta => (
                  <tr key={alerta.id} className="critical-row">
                    <td className="codigo">{alerta.codigo}</td>
                    <td className="nombre">{alerta.nombre}</td>
                    <td className="stock">{alerta.stock}</td>
                    <td className="minimo">{alerta.stock_minimo}</td>
                    <td className="deficit">-{alerta.deficit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="sin-alertas">✅ No hay productos con stock bajo</div>
          )}
        </div>

        {/* Alertas de Vencimiento */}
        <div className="alerta-section">
          <h2>📅 Próximos a Vencer ({alertasVencimiento.length})</h2>
          {alertasVencimiento.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Producto</th>
                  <th>Fecha Vencimiento</th>
                  <th>Días Restantes</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {alertasVencimiento.map(alerta => (
                  <tr key={alerta.id} className={`expiry-row ${alerta.dias_para_vencer <= 0 ? 'expired' : 'warning'}`}>
                    <td className="codigo">{alerta.codigo}</td>
                    <td className="nombre">{alerta.nombre}</td>
                    <td>{new Date(alerta.fecha_vencimiento).toLocaleDateString('es-ES')}</td>
                    <td className="dias">{alerta.dias_para_vencer}</td>
                    <td className="status">
                      {alerta.dias_para_vencer <= 0 ? '❌ VENCIDO' : '⚠️ Próximo a vencer'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="sin-alertas">✅ No hay productos próximos a vencer</div>
          )}
        </div>
      </div>

      {/* Resumen */}
      <div className="resumen">
        <div className="resumen-card critical">
          <h3>🔴 Stock Crítico</h3>
          <p className="numero">{alertasStock.length}</p>
          <p className="descripcion">productos con bajo stock</p>
        </div>
        <div className="resumen-card warning">
          <h3>🟡 Vencimientos</h3>
          <p className="numero">{alertasVencimiento.length}</p>
          <p className="descripcion">próximos a vencer (7 días)</p>
        </div>
        <div className="resumen-card {alertasStock.length + alertasVencimiento.length > 0 ? 'danger' : 'success'}">
          <h3>⚠️ Total de Alertas</h3>
          <p className="numero">{alertasStock.length + alertasVencimiento.length}</p>
          <p className="descripcion">alertas activas</p>
        </div>
      </div>
    </div>
  );
}

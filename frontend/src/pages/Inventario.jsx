import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productosAPI } from '../services/api';
import './Inventario.css';

export default function Inventario() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    codigo: '',
    nombre: '',
    precio: '',
    stock: '',
    stock_minimo: '',
    categoria: ''
  });

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const res = await productosAPI.listar();
      setProductos(res.data);
    } catch (err) {
      console.error('Error:', err);
      alert('Error al cargar productos');
    }
  };

  const handleBuscar = async (e) => {
    if (e.key === 'Enter') {
      if (filtro.trim()) {
        try {
          const res = await productosAPI.buscar(filtro);
          setProductos(res.data);
        } catch (err) {
          console.error('Error:', err);
        }
      } else {
        cargarProductos();
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCrear = async (e) => {
    e.preventDefault();
    try {
      await productosAPI.crear(form);
      alert('Producto creado exitosamente');
      setForm({ codigo: '', nombre: '', precio: '', stock: '', stock_minimo: '', categoria: '' });
      setShowForm(false);
      cargarProductos();
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Eliminar este producto?')) {
      try {
        await productosAPI.eliminar(id);
        cargarProductos();
      } catch (err) {
        alert('Error al eliminar');
      }
    }
  };

  const productosFiltrados = productos.filter(p => 
    p.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    p.codigo.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="inventario">
      <button onClick={() => navigate('/dashboard')} className="btn-back">← Volver</button>
      
      <div className="header">
        <h1>📦 Gestión de Inventario</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancelar' : '➕ Nuevo Producto'}
        </button>
      </div>

      {showForm && (
        <form className="form-container" onSubmit={handleCrear}>
          <h3>Crear Nuevo Producto</h3>
          <input type="text" name="codigo" placeholder="Código" value={form.codigo} onChange={handleInputChange} required />
          <input type="text" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleInputChange} required />
          <input type="number" name="precio" placeholder="Precio" value={form.precio} onChange={handleInputChange} required />
          <input type="number" name="stock" placeholder="Stock Inicial" value={form.stock} onChange={handleInputChange} />
          <input type="number" name="stock_minimo" placeholder="Stock Mínimo" value={form.stock_minimo} onChange={handleInputChange} />
          <input type="text" name="categoria" placeholder="Categoría" value={form.categoria} onChange={handleInputChange} />
          <button type="submit" className="btn-primary">Crear</button>
        </form>
      )}

      <div className="search-container">
        <input 
          type="text" 
          placeholder="Buscar por nombre o código..." 
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          onKeyPress={handleBuscar}
          className="search-input"
        />
      </div>

      <div className="tabla-container">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Mínimo</th>
              <th>Categoría</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map(producto => (
                <tr key={producto.id}>
                  <td>{producto.codigo}</td>
                  <td>{producto.nombre}</td>
                  <td>S/ {parseFloat(producto.precio).toFixed(2)}</td>
                  <td>{producto.stock}</td>
                  <td>{producto.stock_minimo}</td>
                  <td>{producto.categoria || '-'}</td>
                  <td className={producto.stock <= producto.stock_minimo ? 'critical' : 'normal'}>
                    {producto.stock <= producto.stock_minimo ? '⛔ Bajo' : '✅ OK'}
                  </td>
                  <td>
                    <button onClick={() => navigate(`/producto/${producto.id}`)} className="btn-edit">Editar</button>
                    <button onClick={() => handleEliminar(producto.id)} className="btn-delete">Eliminar</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="8" className="sin-datos">No hay productos</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

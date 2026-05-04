import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productosAPI, ventasAPI } from '../services/api';
import './Ventas.css';

export default function Ventas() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProductos, setFilteredProductos] = useState([]);

  useEffect(() => {
    cargarProductos();
  }, []);

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = productos.filter(p => 
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.codigo.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProductos(filtered);
    } else {
      setFilteredProductos(productos);
    }
  }, [searchTerm, productos]);

  const cargarProductos = async () => {
    try {
      const res = await productosAPI.listar();
      setProductos(res.data);
      setFilteredProductos(res.data);
    } catch (err) {
      console.error('Error:', err);
      alert('Error al cargar productos');
    }
  };

  const agregarAlCarrito = (producto) => {
    const itemEnCarrito = carrito.find(item => item.id === producto.id);
    if (itemEnCarrito) {
      if (itemEnCarrito.cantidad < producto.stock) {
        setCarrito(carrito.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1, subtotal: (item.cantidad + 1) * item.precio_unitario }
            : item
        ));
      } else {
        alert('Stock insuficiente');
      }
    } else {
      setCarrito([...carrito, {
        id: producto.id,
        codigo: producto.codigo,
        nombre: producto.nombre,
        precio_unitario: producto.precio,
        cantidad: 1,
        subtotal: producto.precio,
        stock: producto.stock
      }]);
    }
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter(item => item.id !== id));
  };

  const updateCantidad = (id, newCantidad) => {
    if (newCantidad <= 0) {
      eliminarDelCarrito(id);
    } else {
      const item = carrito.find(i => i.id === id);
      if (newCantidad <= item.stock) {
        setCarrito(carrito.map(item =>
          item.id === id
            ? { ...item, cantidad: newCantidad, subtotal: newCantidad * item.precio_unitario }
            : item
        ));
      } else {
        alert('Stock insuficiente');
      }
    }
  };

  const total = carrito.reduce((sum, item) => sum + item.subtotal, 0);

  const registrarVenta = async () => {
    if (carrito.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    try {
      await ventasAPI.crear({
        detalles: carrito.map(item => ({
          producto_id: item.id,
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario,
          subtotal: item.subtotal
        })),
        total: total
      });
      alert('¡Venta registrada exitosamente!');
      setCarrito([]);
      setSearchTerm('');
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="ventas">
      <button onClick={() => navigate('/dashboard')} className="btn-back">← Volver</button>

      <div className="ventas-container">
        <div className="productos-section">
          <h2>🛍️ Productos</h2>
          <input
            type="text"
            placeholder="Buscar producto por nombre o código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <div className="productos-grid">
            {filteredProductos.length > 0 ? (
              filteredProductos.map(producto => (
                <div key={producto.id} className="producto-card">
                  <h4>{producto.nombre}</h4>
                  <p className="codigo">Código: {producto.codigo}</p>
                  <p className="precio">S/ {parseFloat(producto.precio).toFixed(2)}</p>
                  <p className={`stock ${producto.stock <= 5 ? 'bajo' : ''}`}>
                    Stock: {producto.stock}
                  </p>
                  <button 
                    onClick={() => agregarAlCarrito(producto)}
                    disabled={producto.stock === 0}
                    className="btn-agregar"
                  >
                    {producto.stock === 0 ? 'Sin stock' : 'Agregar'}
                  </button>
                </div>
              ))
            ) : (
              <p>No hay productos disponibles</p>
            )}
          </div>
        </div>

        <div className="carrito-section">
          <h2>🛒 Carrito de Compra</h2>
          <div className="carrito-items">
            {carrito.length > 0 ? (
              <>
                {carrito.map(item => (
                  <div key={item.id} className="carrito-item">
                    <div className="item-info">
                      <p><strong>{item.nombre}</strong></p>
                      <p className="precio">S/ {parseFloat(item.precio_unitario).toFixed(2)}</p>
                    </div>
                    <div className="item-cantidad">
                      <input
                        type="number"
                        min="1"
                        value={item.cantidad}
                        onChange={(e) => updateCantidad(item.id, parseInt(e.target.value))}
                      />
                      <span>x</span>
                    </div>
                    <div className="item-subtotal">
                      <p>S/ {parseFloat(item.subtotal).toFixed(2)}</p>
                    </div>
                    <button onClick={() => eliminarDelCarrito(item.id)} className="btn-remove">✕</button>
                  </div>
                ))}
                <div className="carrito-total">
                  <h3>Total: S/ {parseFloat(total).toFixed(2)}</h3>
                  <button onClick={registrarVenta} className="btn-vender">✅ Registrar Venta</button>
                </div>
              </>
            ) : (
              <p className="carrito-vacio">El carrito está vacío</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

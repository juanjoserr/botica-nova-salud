import axios from 'axios';

const API_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token a cada request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Usuarios
export const usuariosAPI = {
  login: (email, password) => api.post('/usuarios/login', { email, password }),
  registro: (nombre, email, password) => api.post('/usuarios/registro', { nombre, email, password }),
  perfil: () => api.get('/usuarios/perfil'),
};

// Productos
export const productosAPI = {
  listar: () => api.get('/productos'),
  obtener: (id) => api.get(`/productos/${id}`),
  crear: (data) => api.post('/productos', data),
  actualizar: (id, data) => api.put(`/productos/${id}`, data),
  eliminar: (id) => api.delete(`/productos/${id}`),
  buscar: (query) => api.get('/productos/buscar', { params: { query } }),
  actualizarStock: (id, cantidad, tipo) => api.put(`/productos/${id}/stock`, { cantidad, tipo }),
};

// Ventas
export const ventasAPI = {
  listar: () => api.get('/ventas'),
  crear: (data) => api.post('/ventas', data),
  historial: () => api.get('/ventas'),
};

// Alertas
export const alertasAPI = {
  obtenerAlertas: () => api.get('/alertas'),
  alertasStock: () => api.get('/alertas/stock'),
  alertasVencimiento: () => api.get('/alertas/vencimiento'),
};

export default api;

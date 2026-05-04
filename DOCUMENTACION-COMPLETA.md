# 🏥 BOTICA NOVA SALUD - DOCUMENTACIÓN COMPLETA

## 📋 Resumen Ejecutivo
Sistema completo de gestión farmacéutica con **frontend React** + **backend Express/MySQL Railway**.

**Estado:** 100% funcional ✅

## 🏗️ Arquitectura
```
Frontend (Vite + React 18)
├── Login + AuthContext (JWT localStorage)
├── Dashboard (resumen + alertas)
├── Inventario (CRUD admin)
├── Ventas (carrito optimizado)
├── Alertas (stock/vencimiento)
└── API proxy localhost:5000

Backend (Express + MySQL Railway)
├── /usuarios (login/registro público)
├── /productos (CRUD + stock protegido)
├── /ventas (registro + transacciones)
├── /alertas (stock/vencimiento)
└── JWT + Roles (admin/vendedor)
```

## 🚀 Instalación
```
1. Backend: cd backend && npm i && npm run dev
2. DB: Railway Query → railway-clean.sql 
3. Admin: node backend-test.js
4. Frontend: cd frontend && npm i && npm run dev
```

## 🔐 Login
- **Admin:** admin@botica.com / admin123
- Roles: admin (CRUD), vendedor (ventas/alertas)

## 📊 MÓDULOS DEL SISTEMA (5 MÓDULOS)

### **Módulo de Inventario**
Permite gestionar todos los productos de la botica.
- Registro de productos ✅
- Control de stock (entradas y salidas) ✅
- Actualización en tiempo real ✅
- Control de fechas de vencimiento ✅

### **Módulo de Ventas**
Permite registrar y controlar las ventas realizadas.
- Registro de ventas ✅
- Cálculo automático de totales ✅
- Descuento automático del stock ✅
- Historial de ventas ✅

### **Módulo de Alertas** 
Permite prevenir desabastecimientos.
- Alertas de bajo stock ✅
- Notificación de productos próximos a vencer ✅
- Panel de productos críticos ✅

### **Módulo de Atención al Cliente**
Optimiza la rapidez del servicio.
- Búsqueda rápida de productos ✅
- Interfaz simple e intuitiva ✅
- Flujo de venta optimizado ✅

### **Módulo de Seguridad**
Protege el acceso al sistema.
- Inicio de sesión (login) ✅
- Control de roles (admin / vendedor) ✅
- Protección de datos ✅

## 🧪 Testing API (Postman)
```
1. POST /usuarios/login → token

2. GET /productos → público

3. Header: Authorization: Bearer [token]

GET /alertas/stock
POST /ventas {detalles:[],total}
PUT /productos/1/stock {cantidad:10,tipo:"entrada"}
```

## 🔧 Deploy Railway
```
1. railway login
2. railway init  
3. railway up (backend)
4. Variables: DB_HOST, JWT_SECRET...
5. railway db → Query railway-clean.sql
```

## 📈 Funcionalidades Avanzadas
- Stock real-time (movimientos tabla)
- Transacciones ACID (venta + stock)
- Búsqueda fuzzy
- Responsive design
- Vite proxy API

## 🏆 Estado Final
**¡TODOS MÓDULOS 100%!** Login → Ventas → Alertas → CRUD perfecto.

**Demo:** localhost:5173 → Listo para producción 🚀

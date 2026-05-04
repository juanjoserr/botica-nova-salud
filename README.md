# 🏥 Botica Nova Salud

Sistema completo de gestión de farmacia con backend Node.js/Express/MySQL y frontend React/Vite.

## 🚀 Instalación Rápida

### 1. Base de Datos (MySQL)
```bash
# Crear DB
CREATE DATABASE botica_nova_salud;

# Ejecutar script
mysql -u root -p botica_nova_salud < backend/database.sql
```

### 2. Backend
```bash
cd backend
copy .env.example .env
# Editar .env con tus creds DB y JWT_SECRET
npm install
npm run dev
```
**URL:** http://localhost:3000

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
**URL:** http://localhost:5173

## 👤 Login de Prueba
- **Admin:** POST /usuarios/registro {nombre:'Admin', email:'admin@botica.com', password:'admin123', rol:'admin'}
- O usa sample data del SQL (si hashed)

## 📋 Endpoints Principales
```
Auth (público):
POST /usuarios/login
POST /usuarios/registro

Productos (token + admin para PUT/DEL):
GET/POST /productos
PUT/DEL /productos/:id

Ventas (token):
POST /ventas
GET /ventas

Alertas (token):
GET /alertas/stock
GET /alertas/vencimiento
```

## 🧪 Testing
1. Login → Dashboard
2. CRUD Productos (admin solo update/delete)
3. Alertas stock/vencimiento
4. Registrar venta → stock baja auto

## 📦 Tech Stack
- Backend: Express, MySQL2, JWT, bcrypt
- Frontend: React, Vite, Axios, React Router
- DB: MySQL (Railway compatible)

¡Listo para producción! 🚀

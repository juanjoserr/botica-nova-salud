-- Script para crear las tablas de Botica Nova Salud
-- Ejecutar en MySQL de Railway

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  rol ENUM('admin', 'vendedor') DEFAULT 'vendedor',
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de productos
CREATE TABLE IF NOT EXISTS productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  codigo VARCHAR(50) UNIQUE NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  stock_minimo INT DEFAULT 5,
  fecha_vencimiento DATE,
  categoria VARCHAR(50),
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Crear tabla de ventas
CREATE TABLE IF NOT EXISTS ventas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  numero_venta VARCHAR(50) UNIQUE NOT NULL,
  usuario_id INT NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  estado ENUM('pendiente', 'completada', 'cancelada') DEFAULT 'completada',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Crear tabla de detalles de venta
CREATE TABLE IF NOT EXISTS detalles_venta (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE,
  FOREIGN KEY (producto_id) REFERENCES productos(id)
);

-- Crear tabla de movimientos de stock
CREATE TABLE IF NOT EXISTS movimientos_stock (
  id INT PRIMARY KEY AUTO_INCREMENT,
  producto_id INT NOT NULL,
  tipo ENUM('entrada', 'salida') NOT NULL,
  cantidad INT NOT NULL,
  motivo VARCHAR(100),
  usuario_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (producto_id) REFERENCES productos(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Insertar usuario admin por defecto (contraseña: admin123)
INSERT INTO usuarios (nombre, email, password, rol) VALUES 
('Admin Sistema', 'admin@botica.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin')
ON DUPLICATE KEY UPDATE id=id;

-- Contraseña: admin123 (bcrypt hash válido)

-- Insertar algunos productos de ejemplo
INSERT INTO productos (codigo, nombre, descripcion, precio, stock, stock_minimo, fecha_vencimiento, categoria) VALUES
('PROD001', 'Aspirina 500mg', 'Analgésico y antipirético', 2.50, 50, 5, '2026-12-31', 'Analgésicos'),
('PROD002', 'Vitamina C 1000mg', 'Suplemento vitamínico', 5.00, 30, 5, '2026-11-30', 'Vitaminas'),
('PROD003', 'Ibuprofeno 400mg', 'Antiinflamatorio', 3.50, 2, 5, '2026-10-31', 'Antiinflamatorios'),
('PROD004', 'Paracetamol 500mg', 'Analgésico', 2.00, 4, 5, '2026-12-15', 'Analgésicos'),
('PROD005', 'Amoxicilina 500mg', 'Antibiótico', 8.50, 15, 5, '2026-09-30', 'Antibióticos')
ON DUPLICATE KEY UPDATE id=id;

-- Índices para optimizar búsquedas
CREATE INDEX idx_productos_codigo ON productos(codigo);
CREATE INDEX idx_productos_nombre ON productos(nombre);
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_ventas_usuario ON ventas(usuario_id);
CREATE INDEX idx_detalles_venta ON detalles_venta(venta_id);

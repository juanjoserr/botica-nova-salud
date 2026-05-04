-- Railway MySQL - Botica Nova Salud (COMPLETE TABLES)
-- Railway Data tab → Query → Paste ALL → Run

USE botica_nova_salud;

DROP TABLE IF EXISTS movimientos_stock, detalles_venta, ventas, productos, usuarios;

CREATE TABLE usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  rol ENUM('admin', 'vendedor') DEFAULT 'vendedor',
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  codigo VARCHAR(50) UNIQUE NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  stock_minimo INT DEFAULT 5,
  fecha_vencimiento DATE,
  categoria VARCHAR(50),
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE ventas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  numero_venta VARCHAR(50) UNIQUE NOT NULL,
  usuario_id INT,
  total DECIMAL(10,2) NOT NULL,
  estado ENUM('pendiente', 'completada', 'cancelada') DEFAULT 'completada',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE detalles_venta (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id INT,
  producto_id INT,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL
);

CREATE TABLE movimientos_stock (
  id INT PRIMARY KEY AUTO_INCREMENT,
  producto_id INT,
  tipo ENUM('entrada', 'salida') NOT NULL,
  cantidad INT NOT NULL,
  motivo VARCHAR(100),
  usuario_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ADMIN USER (admin123 - bcrypt valid)
INSERT INTO usuarios (nombre, email, password, rol) VALUES 
('Admin', 'admin@botica.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- SAMPLE PRODUCTS (low stock for alerts)
INSERT INTO productos (codigo, nombre, descripcion, precio, stock, stock_minimo, fecha_vencimiento, categoria) VALUES
('ASP001', 'Aspirina', 'Analgésico', 2.50, 3, 5, '2025-12-01', 'Analgesicos'),
('VIT001', 'Vitamina C', 'Vitamina', 5.00, 2, 5, '2025-06-15', 'Vitaminas'),
('IBU001', 'Ibuprofeno', 'Antiinflamatorio', 3.50, 4, 5, NULL, 'Antiinflamatorios');

-- INDEXES
CREATE INDEX idx_email ON usuarios(email);
CREATE INDEX idx_codigo ON productos(codigo);
CREATE INDEX idx_stock ON productos(stock);

-- SUCCESS
SELECT '✅ TABLAS CREADAS - 1 Admin + 3 Products' as Status;
SELECT * FROM usuarios;
SELECT * FROM productos;

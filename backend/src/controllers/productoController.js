const pool = require("../config/db");

exports.listar = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [productos] = await connection.query(
      "SELECT * FROM productos WHERE activo = TRUE ORDER BY nombre"
    );
    connection.release();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [productos] = await connection.query(
      "SELECT * FROM productos WHERE id = ?",
      [id]
    );
    connection.release();
    
    if (productos.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    
    res.json(productos[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.crear = async (req, res) => {
  try {
    const { codigo, nombre, descripcion, precio, stock, stock_minimo, fecha_vencimiento, categoria } = req.body;
    
    if (!codigo || !nombre || !precio) {
      return res.status(400).json({ error: "Faltan campos requeridos" });
    }
    
    const connection = await pool.getConnection();
    await connection.query(
      "INSERT INTO productos (codigo, nombre, descripcion, precio, stock, stock_minimo, fecha_vencimiento, categoria) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [codigo, nombre, descripcion, precio, stock || 0, stock_minimo || 5, fecha_vencimiento, categoria]
    );
    connection.release();
    res.json({ mensaje: "Producto creado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, stock_minimo, fecha_vencimiento, categoria } = req.body;
    
    const connection = await pool.getConnection();
    await connection.query(
      "UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=?, stock_minimo=?, fecha_vencimiento=?, categoria=? WHERE id=?",
      [nombre, descripcion, precio, stock, stock_minimo, fecha_vencimiento, categoria, id]
    );
    connection.release();
    res.json({ mensaje: "Producto actualizado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.query(
      "UPDATE productos SET activo = FALSE WHERE id = ?",
      [id]
    );
    connection.release();
    res.json({ mensaje: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizarStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { cantidad, tipo } = req.body; // tipo: 'entrada' o 'salida'
    
    if (!cantidad || !tipo) {
      return res.status(400).json({ error: "Cantidad y tipo requeridos" });
    }
    
    const connection = await pool.getConnection();
    
    if (tipo === "salida") {
      await connection.query(
        "UPDATE productos SET stock = stock - ? WHERE id = ?",
        [cantidad, id]
      );
    } else if (tipo === "entrada") {
      await connection.query(
        "UPDATE productos SET stock = stock + ? WHERE id = ?",
        [cantidad, id]
      );
    }
    
    // Registrar movimiento
    await connection.query(
      "INSERT INTO movimientos_stock (producto_id, tipo, cantidad, usuario_id) VALUES (?, ?, ?, ?)",
      [id, tipo, cantidad, req.usuario.id]
    );
    
    connection.release();
    res.json({ mensaje: "Stock actualizado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.buscar = async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({ error: "Parámetro de búsqueda requerido" });
    }
    
    const connection = await pool.getConnection();
    const [productos] = await connection.query(
      "SELECT * FROM productos WHERE (nombre LIKE ? OR codigo LIKE ? OR categoria LIKE ?) AND activo = TRUE",
      [`%${query}%`, `%${query}%`, `%${query}%`]
    );
    connection.release();
    
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const pool = require("../config/db");

exports.registrarVenta = async (req, res) => {
  let connection;
  try {
    const { detalles, total } = req.body;
    const usuarioId = req.usuario?.id;

    if (!Array.isArray(detalles) || detalles.length === 0) {
      return res.status(400).json({ error: "Detalles de venta requeridos" });
    }

    if (!total || total <= 0) {
      return res.status(400).json({ error: "Total de venta inválido" });
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [result] = await connection.query(
      "INSERT INTO ventas (numero_venta, usuario_id, total) VALUES (?, ?, ?)",
      [`VEN-${Date.now()}`, usuarioId, total]
    );

    const ventaId = result.insertId;

    for (const item of detalles) {
      const { producto_id, cantidad, precio_unitario, subtotal } = item;
      await connection.query(
        "INSERT INTO detalles_venta (venta_id, producto_id, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)",
        [ventaId, producto_id, cantidad, precio_unitario, subtotal]
      );
      await connection.query(
        "UPDATE productos SET stock = stock - ? WHERE id = ?",
        [cantidad, producto_id]
      );

      await connection.query(
        "INSERT INTO movimientos_stock (producto_id, tipo, cantidad, motivo, usuario_id) VALUES (?, 'salida', ?, 'Venta realizada', ?)",
        [producto_id, cantidad, usuarioId]
      );
    }

    await connection.commit();
    connection.release();

    res.json({ mensaje: "Venta registrada", ventaId });
  } catch (error) {
    if (connection) {
      await connection.rollback();
      connection.release();
    }
    res.status(500).json({ error: error.message });
  }
};

exports.historial = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [ventas] = await connection.query(
      `SELECT v.id, v.numero_venta, v.total, v.estado, v.created_at, u.nombre as vendedor
       FROM ventas v
       LEFT JOIN usuarios u ON u.id = v.usuario_id
       ORDER BY v.created_at DESC`
    );
    connection.release();
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
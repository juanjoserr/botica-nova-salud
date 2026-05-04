const pool = require("../config/db");

exports.obtenerAlertas = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [alertas] = await connection.query(
      "SELECT * FROM productos WHERE (stock <= stock_minimo OR (fecha_vencimiento IS NOT NULL AND fecha_vencimiento < DATE_ADD(CURDATE(), INTERVAL 7 DAY))) AND activo = TRUE ORDER BY stock ASC"
    );
    connection.release();
    res.json(alertas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.alertasStock = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [alertas] = await connection.query(
      "SELECT id, codigo, nombre, stock, stock_minimo, (stock_minimo - stock) as deficit FROM productos WHERE stock <= stock_minimo AND activo = TRUE ORDER BY stock ASC"
    );
    connection.release();
    res.json(alertas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.alertasVencimiento = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [alertas] = await connection.query(
      "SELECT id, codigo, nombre, fecha_vencimiento, DATEDIFF(fecha_vencimiento, CURDATE()) as dias_para_vencer FROM productos WHERE fecha_vencimiento IS NOT NULL AND fecha_vencimiento < DATE_ADD(CURDATE(), INTERVAL 7 DAY) AND activo = TRUE ORDER BY fecha_vencimiento ASC"
    );
    connection.release();
    res.json(alertas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
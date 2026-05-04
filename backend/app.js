require('dotenv').config();
const express = require("express");
const cors = require("cors");

const productoRoutes = require("./src/routes/productoRoutes");
const ventaRoutes = require("./src/routes/ventaRoutes");
const alertaRoutes = require("./src/routes/alertaRoutes");
const usuarioRoutes = require("./src/routes/usuarioRoutes");
const { verifyToken } = require("./src/middlewares/auth");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas públicas
app.use("/usuarios", usuarioRoutes);

// Rutas protegidas
app.use("/productos", verifyToken, productoRoutes);
app.use("/ventas", verifyToken, ventaRoutes);
app.use("/alertas", verifyToken, alertaRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal!' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Backend corriendo en http://localhost:${PORT}`);
});

module.exports = app;

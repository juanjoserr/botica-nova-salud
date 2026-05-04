const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");
const { verifyToken } = require("../middlewares/auth");

// Rutas públicas
router.post("/registro", usuarioController.registro);
router.post("/login", usuarioController.login);

// Rutas protegidas
router.get("/perfil", verifyToken, usuarioController.perfil);

module.exports = router;

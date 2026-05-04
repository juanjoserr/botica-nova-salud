const express = require("express");
const router = express.Router();
const controller = require("../controllers/ventaController");

router.post("/", controller.registrarVenta);
router.get("/", controller.historial);

module.exports = router;
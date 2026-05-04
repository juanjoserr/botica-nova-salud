const express = require("express");
const router = express.Router();
const controller = require("../controllers/alertaController");

router.get("/", controller.obtenerAlertas);
router.get("/stock", controller.alertasStock);
router.get("/vencimiento", controller.alertasVencimiento);

module.exports = router;
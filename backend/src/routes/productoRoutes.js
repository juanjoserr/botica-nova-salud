const express = require("express");
const router = express.Router();
const controller = require("../controllers/productoController");
const { verifyRole } = require("../middlewares/auth");

router.get("/", controller.listar);
router.get("/buscar", controller.buscar);
router.get("/:id", controller.obtenerPorId);
router.post("/", controller.crear);
router.put("/:id", verifyRole(['admin']), controller.actualizar);
router.delete("/:id", verifyRole(['admin']), controller.eliminar);
router.put("/:id/stock", controller.actualizarStock);

module.exports = router;

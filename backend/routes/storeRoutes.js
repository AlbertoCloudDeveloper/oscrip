const express = require("express");

const router = express.Router();

const StoreController = require("../controllers/storeController");

// Obtener todas las tiendas
router.get("/", StoreController.getAll);

// Obtener una tienda por ID
router.get("/:id", StoreController.getById);

// Crear una tienda
router.post("/", StoreController.create);

// Actualizar una tienda
router.put("/:id", StoreController.update);

// Eliminar una tienda
router.delete("/:id", StoreController.delete);

module.exports = router;
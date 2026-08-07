const express = require("express");

const router = express.Router();

const TemplateController = require("../controllers/templateController");

// Obtener todas las plantillas
router.get("/", TemplateController.getAll);

// Obtener una plantilla por ID
router.get("/:id", TemplateController.getById);

// Crear una nueva plantilla
router.post("/", TemplateController.create);

// Actualizar una plantilla
router.put("/:id", TemplateController.update);

// Eliminar una plantilla
router.delete("/:id", TemplateController.delete);

module.exports = router;
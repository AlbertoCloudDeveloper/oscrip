const express = require("express");

const router = express.Router();

const AuthController = require("../controllers/authController");

// Ruta para iniciar sesión
router.post("/login", AuthController.login);

// Ruta para registrar un usuario
router.post("/register", AuthController.register);

module.exports = router;
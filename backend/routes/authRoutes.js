const express = require("express");

const router = express.Router();

// Ruta de prueba para iniciar sesión
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Validación básica de los datos recibidos
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Correo electrónico y contraseña son obligatorios."
    });
  }

  // Respuesta temporal para comprobar la comunicación
  // con la aplicación móvil.
  return res.status(200).json({
    success: true,
    message: "Solicitud de inicio de sesión recibida correctamente.",
    user: {
      email: email
    }
  });
});

module.exports = router;
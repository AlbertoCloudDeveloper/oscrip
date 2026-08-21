// Controlador de autenticación de OSCRIP
// Contiene la lógica relacionada con el registro y el inicio de sesión.

const AuthModel = require("../models/authModel");

const AuthController = {

    // Procesar inicio de sesión
    async login(req, res) {

        try {

            // Obtener los datos enviados por el cliente
            const { email, password } = req.body;

            // Validar que los campos sean obligatorios
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "Correo electrónico y contraseña son obligatorios."
                });
            }

            // Buscar el usuario en PostgreSQL mediante su correo
            const usuario = await AuthModel.findByEmail(email);

            // Verificar si el usuario existe
            if (!usuario) {
                return res.status(401).json({
                    success: false,
                    message: "Error en la autenticación."
                });
            }

            // Verificar si el usuario está activo
            if (!usuario.estado) {
                return res.status(403).json({
                    success: false,
                    message: "El usuario se encuentra inactivo."
                });
            }

            // Comparar la contraseña recibida con la almacenada
            if (password !== usuario.password) {
                return res.status(401).json({
                    success: false,
                    message: "Error en la autenticación."
                });
            }

            // Autenticación correcta
            return res.status(200).json({
                success: true,
                message: "Autenticación satisfactoria.",
                user: {
                    id_usuario: usuario.id_usuario,
                    nombres: usuario.nombres,
                    apellidos: usuario.apellidos,
                    correo: usuario.correo
                }
            });

        } catch (error) {

            console.error("Error en el inicio de sesión:", error);

            return res.status(500).json({
                success: false,
                message: "Error interno del servidor."
            });
        }
    },


    // Registrar un nuevo usuario
    async register(req, res) {

        try {

            // Obtener los datos enviados por el cliente
            const {
                nombres,
                apellidos,
                email,
                password,
                telefono
            } = req.body;

            // Validar los campos obligatorios
            if (!nombres || !apellidos || !email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "Nombres, apellidos, correo y contraseña son obligatorios."
                });
            }

            // Comprobar si ya existe un usuario con ese correo
            const usuarioExistente = await AuthModel.findByEmail(email);

            if (usuarioExistente) {
                return res.status(409).json({
                    success: false,
                    message: "El correo electrónico ya está registrado."
                });
            }

            // Crear el nuevo usuario en PostgreSQL
            const nuevoUsuario = await AuthModel.createUser(
                nombres,
                apellidos,
                email,
                password,
                telefono
            );

            // Respuesta de registro exitoso
            return res.status(201).json({
                success: true,
                message: "Usuario registrado correctamente.",
                user: nuevoUsuario
            });

        } catch (error) {

            console.error("Error en el registro:", error);

            return res.status(500).json({
                success: false,
                message: "Error interno del servidor."
            });
        }
    }

};

module.exports = AuthController;
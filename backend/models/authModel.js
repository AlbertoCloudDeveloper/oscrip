// Modelo de autenticación de OSCRIP
// Contiene las consultas relacionadas con los usuarios.

const db = require("../database/connection");

const AuthModel = {

    // Buscar un usuario por su correo electrónico
    async findByEmail(correo) {

        const result = await db.query(
            `SELECT
                id_usuario,
                nombres,
                apellidos,
                correo,
                password,
                telefono,
                estado
             FROM usuarios
             WHERE correo = $1`,
            [correo]
        );

        return result.rows[0];
    },

    // Registrar un nuevo usuario
    async createUser(nombres, apellidos, correo, password, telefono) {

        const result = await db.query(
            `INSERT INTO usuarios
                (nombres, apellidos, correo, password, telefono)
             VALUES
                ($1, $2, $3, $4, $5)
             RETURNING
                id_usuario,
                nombres,
                apellidos,
                correo,
                telefono,
                estado`,
            [nombres, apellidos, correo, password, telefono]
        );

        return result.rows[0];
    }

};

module.exports = AuthModel;
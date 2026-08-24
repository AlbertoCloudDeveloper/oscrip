const db = require("../database/connection");

const StoreModel = {

    // Obtener todas las tiendas
    async getAll() {
        const result = await db.query(
            `SELECT *
             FROM tiendas
             ORDER BY id_tienda ASC`
        );

        return result.rows;
    },

    // Obtener una tienda por ID
    async getById(id) {
        const result = await db.query(
            `SELECT *
             FROM tiendas
             WHERE id_tienda = $1`,
            [id]
        );

        return result.rows[0];
    },

    // Crear una tienda
    async create(data) {
        const result = await db.query(
            `INSERT INTO tiendas
            (id_usuario, nombre, descripcion, logo, banner, estado)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                data.id_usuario,
                data.nombre,
                data.descripcion,
                data.logo,
                data.banner,
                data.estado ?? true
            ]
        );

        return result.rows[0];
    },

    // Actualizar una tienda
    async update(id, data) {
        const result = await db.query(
            `UPDATE tiendas
             SET nombre = $1,
                 descripcion = $2,
                 logo = $3,
                 banner = $4,
                 estado = $5
             WHERE id_tienda = $6
             RETURNING *`,
            [
                data.nombre,
                data.descripcion,
                data.logo,
                data.banner,
                data.estado,
                id
            ]
        );

        return result.rows[0];
    },

    // Eliminar una tienda
    async delete(id) {
        const result = await db.query(
            `DELETE FROM tiendas
             WHERE id_tienda = $1
             RETURNING *`,
            [id]
        );

        return result.rows[0];
    }

};

module.exports = StoreModel;
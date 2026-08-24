const db = require("../database/connection");

const CategoryModel = {

    // Obtener todas las categorías
    async getAll() {
        const result = await db.query(
            `SELECT *
             FROM categorias
             ORDER BY id_categoria ASC`
        );

        return result.rows;
    },

    // Obtener categoría por ID
    async getById(id) {
        const result = await db.query(
            `SELECT *
             FROM categorias
             WHERE id_categoria = $1`,
            [id]
        );

        return result.rows[0];
    },

    // Crear categoría
    async create(data) {
        const result = await db.query(
            `INSERT INTO categorias
            (nombre, descripcion, estado)
            VALUES ($1, $2, $3)
            RETURNING *`,
            [
                data.nombre,
                data.descripcion,
                data.estado ?? true
            ]
        );

        return result.rows[0];
    },

    // Actualizar categoría
    async update(id, data) {
        const result = await db.query(
            `UPDATE categorias
             SET nombre = $1,
                 descripcion = $2,
                 estado = $3
             WHERE id_categoria = $4
             RETURNING *`,
            [
                data.nombre,
                data.descripcion,
                data.estado,
                id
            ]
        );

        return result.rows[0];
    },

    // Eliminar categoría
    async delete(id) {
        const result = await db.query(
            `DELETE FROM categorias
             WHERE id_categoria = $1
             RETURNING *`,
            [id]
        );

        return result.rows[0];
    }

};

module.exports = CategoryModel;
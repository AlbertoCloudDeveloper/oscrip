const db = require("../database/connection");

const TemplateModel = {

    // Obtener todas las plantillas
    async getAll() {

        const result = await db.query(
            "SELECT * FROM plantillas ORDER BY id_plantilla ASC"
        );

        return result.rows;

    },

    // Obtener una plantilla por ID
    async getById(id) {

        const result = await db.query(
            "SELECT * FROM plantillas WHERE id_plantilla = $1",
            [id]
        );

        return result.rows[0];

    },

    // Crear una nueva plantilla
    async create(data) {

        const result = await db.query(
            `INSERT INTO plantillas
            (nombre, descripcion, imagen_preview, estado)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [
                data.nombre,
                data.descripcion,
                data.imagen_preview,
                data.estado
            ]
        );

        return result.rows[0];

    },

    // Actualizar una plantilla
    async update(id, data) {

        const result = await db.query(
            `UPDATE plantillas
            SET
                nombre = $1,
                descripcion = $2,
                imagen_preview = $3,
                estado = $4
            WHERE id_plantilla = $5
            RETURNING *`,
            [
                data.nombre,
                data.descripcion,
                data.imagen_preview ,
                data.estado,
                id
            ]
        );

        return result.rows[0];

    },

    // Eliminar una plantilla
    async delete(id) {

        const result = await db.query(
            "DELETE FROM plantillas WHERE id_plantilla = $1 RETURNING *",
            [id]
        );

        return result.rows[0];

    }

};

module.exports = TemplateModel;
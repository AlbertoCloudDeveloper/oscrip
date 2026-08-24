const db = require("../database/connection");

const ProductModel = {

    // Obtener todos los productos/servicios
    async getAll() {
        const result = await db.query(
            `SELECT *
             FROM productos
             ORDER BY id_producto ASC`
        );

        return result.rows;
    },

    // Obtener producto por ID
    async getById(id) {
        const result = await db.query(
            `SELECT *
             FROM productos
             WHERE id_producto = $1`,
            [id]
        );

        return result.rows[0];
    },

    // Crear producto/servicio
    async create(data) {
        const result = await db.query(
            `INSERT INTO productos
            (id_tienda, id_categoria, nombre, descripcion, precio, imagen, stock, estado)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *`,
            [
                data.id_tienda,
                data.id_categoria,
                data.nombre,
                data.descripcion,
                data.precio,
                data.imagen,
                data.stock ?? 0,
                data.estado ?? true
            ]
        );

        return result.rows[0];
    },

    // Actualizar producto/servicio
    async update(id, data) {
        const result = await db.query(
            `UPDATE productos
             SET id_categoria = $1,
                 nombre = $2,
                 descripcion = $3,
                 precio = $4,
                 imagen = $5,
                 stock = $6,
                 estado = $7
             WHERE id_producto = $8
             RETURNING *`,
            [
                data.id_categoria,
                data.nombre,
                data.descripcion,
                data.precio,
                data.imagen,
                data.stock,
                data.estado,
                id
            ]
        );

        return result.rows[0];
    },

    // Eliminar producto/servicio
    async delete(id) {
        const result = await db.query(
            `DELETE FROM productos
             WHERE id_producto = $1
             RETURNING *`,
            [id]
        );

        return result.rows[0];
    }

};

module.exports = ProductModel;
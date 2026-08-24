const db = require("../database/connection");

const OrderModel = {

    // Obtener todos los pedidos
    async getAll() {
        const result = await db.query(
            `SELECT *
             FROM pedidos
             ORDER BY id_pedido ASC`
        );

        return result.rows;
    },

    // Obtener pedido por ID
    async getById(id) {
        const result = await db.query(
            `SELECT *
             FROM pedidos
             WHERE id_pedido = $1`,
            [id]
        );

        return result.rows[0];
    },

    // Crear pedido
    async create(data) {
        const result = await db.query(
            `INSERT INTO pedidos
            (id_tienda, nombre_cliente, correo_cliente, telefono_cliente, total, estado, observaciones)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [
                data.id_tienda,
                data.nombre_cliente,
                data.correo_cliente,
                data.telefono_cliente,
                data.total ?? 0,
                data.estado ?? "Pendiente",
                data.observaciones
            ]
        );

        return result.rows[0];
    },

    // Actualizar pedido
    async update(id, data) {
        const result = await db.query(
            `UPDATE pedidos
             SET nombre_cliente = $1,
                 correo_cliente = $2,
                 telefono_cliente = $3,
                 total = $4,
                 estado = $5,
                 observaciones = $6
             WHERE id_pedido = $7
             RETURNING *`,
            [
                data.nombre_cliente,
                data.correo_cliente,
                data.telefono_cliente,
                data.total,
                data.estado,
                data.observaciones,
                id
            ]
        );

        return result.rows[0];
    },

    // Eliminar pedido
    async delete(id) {
        const result = await db.query(
            `DELETE FROM pedidos
             WHERE id_pedido = $1
             RETURNING *`,
            [id]
        );

        return result.rows[0];
    }

};

module.exports = OrderModel;
const OrderModel = require("../models/orderModel");

const OrderController = {

    // Obtener pedidos
    async getAll(req, res) {
        try {
            const orders = await OrderModel.getAll();
            res.status(200).json(orders);
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar los pedidos."
            });
        }
    },

    // Obtener pedido por ID
    async getById(req, res) {
        try {
            const order = await OrderModel.getById(req.params.id);

            if (!order) {
                return res.status(404).json({
                    message: "Pedido no encontrado."
                });
            }

            res.status(200).json(order);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar el pedido."
            });
        }
    },

    // Crear pedido
    async create(req, res) {
        try {
            const {
                id_tienda,
                nombre_cliente,
                correo_cliente,
                telefono_cliente,
                total,
                estado,
                observaciones
            } = req.body;

            if (!id_tienda || !nombre_cliente || !correo_cliente) {
                return res.status(400).json({
                    message: "Tienda, nombre y correo del cliente son obligatorios."
                });
            }

            if (total !== undefined && total < 0) {
                return res.status(400).json({
                    message: "El total no puede ser negativo."
                });
            }

            const order = await OrderModel.create({
                id_tienda,
                nombre_cliente,
                correo_cliente,
                telefono_cliente,
                total,
                estado,
                observaciones
            });

            res.status(201).json(order);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al crear el pedido."
            });
        }
    },

    // Actualizar pedido
    async update(req, res) {
        try {
            const order = await OrderModel.update(
                req.params.id,
                req.body
            );

            if (!order) {
                return res.status(404).json({
                    message: "Pedido no encontrado."
                });
            }

            res.status(200).json(order);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al actualizar el pedido."
            });
        }
    },

    // Eliminar pedido
    async delete(req, res) {
        try {
            const order = await OrderModel.delete(req.params.id);

            if (!order) {
                return res.status(404).json({
                    message: "Pedido no encontrado."
                });
            }

            res.status(200).json({
                message: "Pedido eliminado correctamente.",
                order
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al eliminar el pedido."
            });
        }
    }

};

module.exports = OrderController;
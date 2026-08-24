const StoreModel = require("../models/storeModel");

const StoreController = {

    // Obtener todas las tiendas
    async getAll(req, res) {
        try {
            const stores = await StoreModel.getAll();
            res.status(200).json(stores);
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar las tiendas."
            });
        }
    },

    // Obtener una tienda por ID
    async getById(req, res) {
        try {
            const store = await StoreModel.getById(req.params.id);

            if (!store) {
                return res.status(404).json({
                    message: "Tienda no encontrada."
                });
            }

            res.status(200).json(store);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar la tienda."
            });
        }
    },

    // Crear una tienda
    async create(req, res) {
        try {
            const {
                id_usuario,
                nombre,
                descripcion,
                logo,
                banner,
                estado
            } = req.body;

            if (!id_usuario || !nombre) {
                return res.status(400).json({
                    message: "El usuario y el nombre de la tienda son obligatorios."
                });
            }

            const store = await StoreModel.create({
                id_usuario,
                nombre,
                descripcion,
                logo,
                banner,
                estado
            });

            res.status(201).json(store);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al crear la tienda."
            });
        }
    },

    // Actualizar una tienda
    async update(req, res) {
        try {
            const store = await StoreModel.update(
                req.params.id,
                req.body
            );

            if (!store) {
                return res.status(404).json({
                    message: "Tienda no encontrada."
                });
            }

            res.status(200).json(store);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al actualizar la tienda."
            });
        }
    },

    // Eliminar una tienda
    async delete(req, res) {
        try {
            const store = await StoreModel.delete(req.params.id);

            if (!store) {
                return res.status(404).json({
                    message: "Tienda no encontrada."
                });
            }

            res.status(200).json({
                message: "Tienda eliminada correctamente.",
                store
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al eliminar la tienda."
            });
        }
    }

};

module.exports = StoreController;
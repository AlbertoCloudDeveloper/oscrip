const CategoryModel = require("../models/categoryModel");

const CategoryController = {

    // Obtener categorías
    async getAll(req, res) {
        try {
            const categories = await CategoryModel.getAll();
            res.status(200).json(categories);
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar las categorías."
            });
        }
    },

    // Obtener categoría por ID
    async getById(req, res) {
        try {
            const category = await CategoryModel.getById(req.params.id);

            if (!category) {
                return res.status(404).json({
                    message: "Categoría no encontrada."
                });
            }

            res.status(200).json(category);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar la categoría."
            });
        }
    },

    // Crear categoría
    async create(req, res) {
        try {
            const { nombre, descripcion, estado } = req.body;

            if (!nombre) {
                return res.status(400).json({
                    message: "El nombre de la categoría es obligatorio."
                });
            }

            const category = await CategoryModel.create({
                nombre,
                descripcion,
                estado
            });

            res.status(201).json(category);

        } catch (error) {
            console.error(error);

            if (error.code === "23505") {
                return res.status(409).json({
                    message: "La categoría ya existe."
                });
            }

            res.status(500).json({
                message: "Error al crear la categoría."
            });
        }
    },

    // Actualizar categoría
    async update(req, res) {
        try {
            const category = await CategoryModel.update(
                req.params.id,
                req.body
            );

            if (!category) {
                return res.status(404).json({
                    message: "Categoría no encontrada."
                });
            }

            res.status(200).json(category);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al actualizar la categoría."
            });
        }
    },

    // Eliminar categoría
    async delete(req, res) {
        try {
            const category = await CategoryModel.delete(req.params.id);

            if (!category) {
                return res.status(404).json({
                    message: "Categoría no encontrada."
                });
            }

            res.status(200).json({
                message: "Categoría eliminada correctamente.",
                category
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al eliminar la categoría."
            });
        }
    }

};

module.exports = CategoryController;
const ProductModel = require("../models/productModel");

const ProductController = {

    // Obtener todos los productos
    async getAll(req, res) {
        try {
            const products = await ProductModel.getAll();
            res.status(200).json(products);
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar los productos."
            });
        }
    },

    // Obtener producto por ID
    async getById(req, res) {
        try {
            const product = await ProductModel.getById(req.params.id);

            if (!product) {
                return res.status(404).json({
                    message: "Producto no encontrado."
                });
            }

            res.status(200).json(product);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar el producto."
            });
        }
    },

    // Crear producto
    async create(req, res) {
        try {
            const {
                id_tienda,
                id_categoria,
                nombre,
                descripcion,
                precio,
                imagen,
                stock,
                estado
            } = req.body;

            if (
                !id_tienda ||
                !id_categoria ||
                !nombre ||
                precio === undefined
            ) {
                return res.status(400).json({
                    message: "Tienda, categoría, nombre y precio son obligatorios."
                });
            }

            if (precio < 0 || (stock !== undefined && stock < 0)) {
                return res.status(400).json({
                    message: "El precio y el stock no pueden ser negativos."
                });
            }

            const product = await ProductModel.create({
                id_tienda,
                id_categoria,
                nombre,
                descripcion,
                precio,
                imagen,
                stock,
                estado
            });

            res.status(201).json(product);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al crear el producto."
            });
        }
    },

    // Actualizar producto
    async update(req, res) {
        try {
            const product = await ProductModel.update(
                req.params.id,
                req.body
            );

            if (!product) {
                return res.status(404).json({
                    message: "Producto no encontrado."
                });
            }

            res.status(200).json(product);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al actualizar el producto."
            });
        }
    },

    // Eliminar producto
    async delete(req, res) {
        try {
            const product = await ProductModel.delete(req.params.id);

            if (!product) {
                return res.status(404).json({
                    message: "Producto no encontrado."
                });
            }

            res.status(200).json({
                message: "Producto eliminado correctamente.",
                product
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al eliminar el producto."
            });
        }
    }

};

module.exports = ProductController;
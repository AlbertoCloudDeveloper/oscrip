const TemplateModel = require("../models/templateModel");

const TemplateController = {

    // Obtener todas las plantillas
    async getAll(req, res) {
        try {
            const templates = await TemplateModel.getAll();
            res.status(200).json(templates);
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar las plantillas."
            });
        }
    },

    // Obtener una plantilla por ID
    async getById(req, res) {
        try {
            const template = await TemplateModel.getById(req.params.id);

            if (!template) {
                return res.status(404).json({
                    message: "Plantilla no encontrada."
                });
            }

            res.status(200).json(template);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al consultar la plantilla."
            });
        }
    },

    // Crear una plantilla
    async create(req, res) {
        try {
            const template = await TemplateModel.create(req.body);

            res.status(201).json(template);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al crear la plantilla."
            });
        }
    },

    // Actualizar una plantilla
    async update(req, res) {
        try {
            const template = await TemplateModel.update(
                req.params.id,
                req.body
            );

            res.status(200).json(template);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al actualizar la plantilla."
            });
        }
    },

    // Eliminar una plantilla
    async delete(req, res) {
        try {
            const template = await TemplateModel.delete(req.params.id);

            res.status(200).json(template);

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Error al eliminar la plantilla."
            });
        }
    }

};

module.exports = TemplateController;
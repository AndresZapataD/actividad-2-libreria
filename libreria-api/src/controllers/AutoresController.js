import {
    create,
    getAll,
    getById,
    update,
    remove
} from "../models/prisma/autorModel.js";

export const crearAutor = async (req, res) => {
    try {
        const { nombre, apellido } = req.body;
        const data = await create(nombre, apellido);
        res.status(201).json(data);
    } catch (error) {
        console.error("Error creating autor:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getAutores = async (req, res) => {
    try {
        const data = await getAll();
        res.status(200).json(data);
    } catch (error) {
        console.error("Error fetching autores:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getAutorById = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await getById(id);

        if (!data) {
            return res.status(404).json({ error: "Autor not found" });
        }

        res.status(200).json(data);

    } catch (error) {
        console.error("Error fetching autor:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const updateAutor = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido } = req.body;

        const data = await update(id, nombre, apellido);

        res.status(200).json(data);

    } catch (error) {
        console.error("Error updating autor:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const deleteAutor = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await remove(id);

        res.status(200).json({
            message: "Autor deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting autor:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
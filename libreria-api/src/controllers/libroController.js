import {
    create,
    getAll,
    getById,
    update,
    remove
} from "../models/prisma/libroModel.js";

export const crearLibro = async (req, res) => {
    try {
        const { titulo, autor_id, categoria_id } = req.body;
        const data = await create(titulo, autor_id, categoria_id);
        res.status(201).json(data);
    } catch (error) {
        console.error("Error creating libro:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getLibros = async (req, res) => {
    try {
        const data = await getAll();
        res.status(200).json(data);
    } catch (error) {
        console.error("Error fetching libros:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getLibroById = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await getById(id);

        if (!data) {
            return res.status(404).json({ error: "Libro not found" });
        }

        res.status(200).json(data);

    } catch (error) {
        console.error("Error fetching libro:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const updateLibro = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, autor_id, categoria_id } = req.body;

        const data = await update(id, titulo, autor_id, categoria_id);

        res.status(200).json(data);

    } catch (error) {
        console.error("Error updating libro:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const deleteLibro = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await remove(id);

        res.status(200).json({
            message: "Libro deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting libro:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

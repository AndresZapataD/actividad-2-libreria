import {
    create,
    getAll,
    getById,
    update,
    remove
} from "../models/prisma/categoriaModel.js";

export const crearCategoria = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        const data = await create(nombre, descripcion);
        res.status(201).json(data);
    } catch (error) {
        console.error("Error creating category:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getCategorias = async (req, res) => {
    try {
        const data = await getAll();
        res.status(200).json(data);
    } catch (error) {
        console.error("Error fetching categories:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const getCategoriaById = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await getById(id);

        if (!data) {
            return res.status(404).json({ error: "Category not found" });
        }

        res.status(200).json(data);

    } catch (error) {
        console.error("Error fetching category:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const updateCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;

        const data = await update(id, nombre, descripcion);

        res.status(200).json(data);

    } catch (error) {
        console.error("Error updating category:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const deleteCategoria = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await remove(id);

        res.status(200).json({
            message: "Category deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting category:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
import { pool } from "../../config/db.js";

export const getAll = async () => {
    const data = await pool.query(
        "SELECT * FROM categorias"
    );

    return data;
};

export const getById = async (id) => {
    const data = await pool.query(
        "SELECT * FROM categorias WHERE id = $1",
        [id]
    );

    return data;
};

export const create = async (nombre, descripcion) => {
    const data = await pool.query(
        "INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) RETURNING *",
        [nombre, descripcion]
    );

    return data;
};

export const update = async (id, nombre, descripcion) => {
    const data = await pool.query(
        "UPDATE categorias SET nombre = $1, descripcion = $2 WHERE id = $3",
        [nombre, descripcion, id]
    );

    return data;
};

export const remove = async (id) => {
    const data = await pool.query(
        "DELETE FROM categorias WHERE id = $1",
        [id]
    );

    return data;
};
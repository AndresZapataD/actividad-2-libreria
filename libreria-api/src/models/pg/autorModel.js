import { pool } from "../../config/db.js";

export const getAll = async () => {
    const data = await pool.query(
        "SELECT * FROM autores"
    );

    return data;
};

export const getById = async (id) => {
    const data = await pool.query(
        "SELECT * FROM autores WHERE id = $1",
        [id]
    );

    return data;
};

export const create = async (nombre, apellido) => {
    const data = await pool.query(
        "INSERT INTO autores (nombre, apellido) VALUES ($1, $2) RETURNING *",
        [nombre, apellido]
    );

    return data;
};

export const update = async (id, nombre, apellido) => {
    const data = await pool.query(
        "UPDATE autores SET nombre = $1, apellido = $2 WHERE id = $3",
        [nombre, apellido, id]
    );

    return data;
};

export const remove = async (id) => {
    const data = await pool.query(
        "DELETE FROM autores WHERE id = $1",
        [id]
    );

    return data;
};

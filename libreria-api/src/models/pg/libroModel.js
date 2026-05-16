import { pool } from "../../config/db.js";

export const getAll = async () => {
    const data = await pool.query(
        "SELECT * FROM libros"
    );

    return data;
};

export const getById = async (id) => {
    const data = await pool.query(
        "SELECT * FROM libros WHERE id = $1",
        [id]
    );

    return data;
};

export const create = async (titulo, descripcion, autor_id, categoria_id) => {
    const data = await pool.query(
        "INSERT INTO libros (titulo, descripcion, autor_id, categoria_id) VALUES ($1, $2, $3, $4) RETURNING *",
        [titulo, descripcion, autor_id, categoria_id]
    );

    return data;
};

export const update = async (id, titulo, descripcion, autor_id, categoria_id) => {
    const data = await pool.query(
        "UPDATE libros SET titulo = $1, descripcion = $2, autor_id = $3, categoria_id = $4 WHERE id = $5",
        [titulo, descripcion, autor_id, categoria_id, id]
    );

    return data;
};

export const remove = async (id) => {
    const data = await pool.query(
        "DELETE FROM libros WHERE id = $1",
        [id]
    );

    return data;
};

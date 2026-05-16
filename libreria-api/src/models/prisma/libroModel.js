import { prisma } from "../../config/db.js";

export const getAll = async () => {
    return await prisma.libro.findMany({
        include: {
            autor: true,
            categoria: true
        }
    });
};

export const getById = async (id) => {
    return await prisma.libro.findUnique({
        where: { id: parseInt(id) },
        include: {
            autor: true,
            categoria: true
        }
    });
};

export const create = async (titulo, autor_id, categoria_id) => {
    return await prisma.libro.create({
        data: {
            titulo,
            autor_id: parseInt(autor_id),
            categoria_id: parseInt(categoria_id)
        },
        include: {
            autor: true,
            categoria: true
        }
    });
};

export const update = async (id, titulo, autor_id, categoria_id) => {
    return await prisma.libro.update({
        where: { id: parseInt(id) },
        data: {
            titulo,
            autor_id: parseInt(autor_id),
            categoria_id: parseInt(categoria_id)
        },
        include: {
            autor: true,
            categoria: true
        }
    });
};

export const remove = async (id) => {
    return await prisma.libro.delete({
        where: { id: parseInt(id) }
    });
};
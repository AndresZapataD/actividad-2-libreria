import { prisma } from "../../config/db.js";

export const getAll = async () => {
    return await prisma.autor.findMany();
};

export const getById = async (id) => {
    return await prisma.autor.findUnique({
        where: { id: parseInt(id) },
        include: { libros: true }
    });
};

export const create = async (nombre, apellido) => {
    return await prisma.autor.create({
        data: {
            nombre,
            apellido
        }
    });
};

export const update = async (id, nombre, apellido) => {
    return await prisma.autor.update({
        where: { id: parseInt(id) },
        data: {
            nombre,
            apellido
        }
    });
};

export const remove = async (id) => {
    return await prisma.autor.delete({
        where: { id: parseInt(id) }
    });
};

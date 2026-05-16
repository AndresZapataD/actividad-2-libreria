import { prisma } from "../../config/db.js";

export const getAll = async () => {
    return await prisma.categoria.findMany();
};

export const getById = async (id) => {
    return await prisma.categoria.findUnique({
        where: { id: parseInt(id) },
        include: { libros: true }
    });
};

export const create = async (nombre, descripcion) => {
    return await prisma.categoria.create({
        data: {
            nombre,
            descripcion
        }
    });
};

export const update = async (id, nombre, descripcion) => {
    return await prisma.categoria.update({
        where: { id: parseInt(id) },
        data: {
            nombre,
            descripcion
        }
    });
};

export const remove = async (id) => {
    return await prisma.categoria.delete({
        where: { id: parseInt(id) }
    });
};

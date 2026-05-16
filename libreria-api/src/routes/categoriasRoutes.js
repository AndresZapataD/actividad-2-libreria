import express from "express";

import {
    crearCategoria,
    getCategorias,
    getCategoriaById,
    updateCategoria,
    deleteCategoria
} from "../controllers/categoriaController.js";

const routes = express.Router();

routes.post("/", crearCategoria);

routes.get("/", getCategorias);

routes.get("/:id", getCategoriaById);

routes.put("/:id", updateCategoria);

routes.delete("/:id", deleteCategoria);

export default routes;
import express from "express";

import {
    crearLibro,
    getLibros,
    getLibroById,
    updateLibro,
    deleteLibro
} from "../controllers/libroController.js";

const routes = express.Router();

routes.post("/", crearLibro);

routes.get("/", getLibros);

routes.get("/:id", getLibroById);

routes.put("/:id", updateLibro);

routes.delete("/:id", deleteLibro);

export default routes;

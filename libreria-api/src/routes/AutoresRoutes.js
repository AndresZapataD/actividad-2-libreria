import express from 'express';

import {
    crearAutor,
    getAutores,
    getAutorById,
    updateAutor,
    deleteAutor
} from '../controllers/AutoresController.js';

const routes = express.Router();

routes.post("/", crearAutor);
routes.get("/", getAutores);
routes.get("/:id", getAutorById);
routes.put("/:id", updateAutor);
routes.delete("/:id", deleteAutor);

export default routes;
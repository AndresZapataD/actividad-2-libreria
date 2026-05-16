// app.js

import express from "express";
import { conectDB } from "./src/config/db.js";
import categoriasRoutes from "./src/routes/categoriasRoutes.js";
import autoresRoutes from "./src/routes/AutoresRoutes.js";
import librosRoutes from "./src/routes/librosRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/autores", autoresRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/libros", librosRoutes);

// Conexión BD
conectDB();

const PORT = process.env.PORT || 3500;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
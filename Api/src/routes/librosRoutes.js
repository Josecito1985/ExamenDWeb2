import { Router } from "express";
import { getLibros, getLibroById } from "../controllers/librosController.js";

const router = Router();

// Ruta para obtener todos los libros
router.get('/libros', getLibros);

// Ruta para obtener un libro por su ID
router.get('/libros/:id', getLibroById);

export default router;
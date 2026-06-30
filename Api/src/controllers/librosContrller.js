import Libro from '../models/Libro.js';

// Controlador para obtener todos los libros
export const getLibros = async (req, res) => {
    try {
        const libros = await Libro.findAll(); // Obtiene todos los libros de la base de datos
        res.json(libros);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los libros' , error: error.message });
    }
};

// Controlador para obtener un libro por su ID
export const getLibroById = async (req, res) => {
    try {
        const { id } = req.params; // Obtiene el ID del libro desde los parámetros de la URL
        const libro = await Libro.findByPk(id); // Busca el libro por su clave primaria (ID)
        if (!libro) {
            return res.status(404).json({ mensaje: 'Libro no encontrado' });
        }
        res.json(libro);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el libro' , error: error.message });
    }
};
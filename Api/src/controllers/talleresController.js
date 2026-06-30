import Taller from '../models/talleresModel.js';

// Controlador para obtener todos los talleres
export const getTalleres = async (req, res) => {
    try {
        const talleres = await Taller.findAll(); // Obtiene todos los talleres de la base de datos
        res.json(talleres);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los talleres', error: error.message });
    }
};

// Controlador para obtener un taller por su ID
export const getTallerById = async (req, res) => {
    try {
        const taller = await Taller.findByPk(req.params.id); // Busca el taller por su clave primaria (ID)
        if (!taller) {
            return res.status(404).json({ mensaje: 'Taller no encontrado' });
        }
        res.json(taller);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el taller', error: error.message });
    }
};
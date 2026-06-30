import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Libro = sequelize.define('Libro', {
    // Cada propiedad representa una columna de la tabla.
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,      
        autoIncrement: true,   
    },
    titulo: {
        type: DataTypes.STRING(100),
        allowNull: false,      
    },
    autor: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    isbn: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
    paginas: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    editorial: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },
    sinopsis: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'libros',    
    timestamps: false,        
});

export default Libro;
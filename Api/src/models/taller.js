import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Taller = sequelize.define('Taller', {
    // Cada propiedad representa una columna de la tabla.
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,      
        autoIncrement: true,   
    },
    nombre: {
        type: DataTypes.STRING(255),
        allowNull: false,      
    },
    profesor: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    duracionMeses: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    costo: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    diaHorario: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },
    requisitos: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'talleres',    
    timestamps: false,        
});

export default Taller;
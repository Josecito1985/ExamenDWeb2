import 'dotenv/config';

import app from './app.js'; 
import sequelize from './config/database.js';

const PORT = process.env.PORT || 3000;

sequelize
    .authenticate()
    .then(() => {
        console.log('Conexión a la base de datos establecida correctamente.');
        app.listen(PORT, () => {
            console.log(`🚀 App corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('💥 Error al conectar a la base de datos:', error);
    }); 


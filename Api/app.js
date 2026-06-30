import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import librosRoutes from './routes/librosRoutes.js';
import talleresRoutes from './routes/talleresRoutes.js';

const app = express();




app.use(cors());           // Permite que React se conecte
app.use(morgan('dev'));    // Muestra: GET /products 200 en consola
app.use(express.json());   // Entiende los objetos JSON que enviamos

// Rutas
app.use('/api', librosRoutes);
app.use('/api', talleresRoutes);

export default app;
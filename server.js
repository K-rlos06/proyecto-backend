require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URL = process.env.MONGODB_URL;

app.use(express.json());

// Conexión a MongoDB
mongoose.connect(MONGODB_URL)
.then(() => {
    console.log('Conexión exitosa a MongoDB Atlas');
})
.catch(err => {
    console.log('Error de conexión:', err.message);
    process.exit(1);
});

// Rutas de juegos
const juegoRoutes = require('./routes/juegoRoutes');
app.use('/api/juegos', juegoRoutes);

// Rutas de reseñas
const resenaRoutes = require('./routes/resenaRoutes');
app.use('/api/resenas', resenaRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

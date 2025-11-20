const express = require('express');
const router = express.Router();
const juegoController = require('../controller/juegoController');

// Crear juego
router.post('/', juegoController.crearJuego);

// Obtener todos los juegos
router.get('/', juegoController.obtenerJuegos);

// Obtener juego por ID
router.get('/:id', juegoController.obtenerJuegoPorId);

// Actualizar juego
router.put('/:id', juegoController.actualizarJuego);

// Eliminar juego
router.delete('/:id', juegoController.eliminarJuego);

module.exports = router;

const express = require('express');
const router = express.Router();

const {
    crearResena,
    obtenerResenas,
    obtenerResenaPorId,
    actualizarResena,
    eliminarResena
} = require('../controller/resenaController');

router.post('/crear', crearResena);
router.get('/', obtenerResenas);
router.get('/:id', obtenerResenaPorId);
router.put('/:id', actualizarResena);
router.delete('/:id', eliminarResena);

module.exports = router;


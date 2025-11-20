const Juego = require('../models/juego');

//casos exitosos 
// //201 = cuando se creo correctamente post- crear 
// //200 = el resultado pedido fue exitoso get-put-delete 
 
//casos de error 
// //400 = cuando los datos son invalidos (es cukoa dek usuario) 
// //404 = los recursos no existe 
// //500 = error del servidor

// Crear juego
exports.crearJuego = async (req, res) => {
    try {
        const nuevoJuego = new Juego(req.body);
        await nuevoJuego.save();
        res.status(201).json(nuevoJuego);
    } catch (error) {
        res.status(400).json({
            error: 'Error al agregar el juego, verifique los datos',
            details: error.message
        });
    }
};

// Obtener todos los juegos
exports.obtenerJuegos = async (req, res) => {
    try {
        const juegos = await Juego.find();
        res.status(200).json(juegos);
    } catch (error) {
        res.status(500).json({ error: 'Error interno al obtener los juegos' });
    }
};

// Obtener juego por ID
exports.obtenerJuegoPorId = async (req, res) => {
    try {
        const juego = await Juego.findById(req.params.id);

        if (!juego) {
            return res.status(404).json({ msg: 'Juego no encontrado' });
        }

        res.status(200).json(juego);
    } catch (error) {
        res.status(500).json({ error: 'Error al buscar el juego' });
    }
};

// Actualizar juego
exports.actualizarJuego = async (req, res) => {
    try {
        const juegoActualizado = await Juego.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!juegoActualizado) {
            return res.status(404).json({ msg: 'Juego no encontrado para actualizar' });
        }

        res.status(200).json(juegoActualizado);
    } catch (error) {
        res.status(400).json({
            error: 'Error al actualizar el juego',
            details: error.message
        });
    }
};

// Eliminar juego
exports.eliminarJuego = async (req, res) => {
    try {
        const juegoEliminado = await Juego.findByIdAndDelete(req.params.id);

        if (!juegoEliminado) {
            return res.status(404).json({ msg: 'Juego no encontrado para eliminar' });
        }

        res.status(200).json({ msg: 'Juego eliminado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el juego' });
    }
};

const Resena = require('../models/resena');

exports.crearResena = async (req, res) => {
    try {
        const nuevaResena = new Resena(req.body);
        await nuevaResena.save();
        res.status(201).json(nuevaResena);
    } catch (error) {
        res.status(400).json({ error: 'Error al crear reseña', details: error.message });
    }
};

exports.obtenerResenas = async (req, res) => {
    try {
        const resenas = await Resena.find().populate('juegoId');
        res.status(200).json(resenas);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener reseñas' });
    }
};

exports.obtenerResenaPorId = async (req, res) => {
    try {
        const resena = await Resena.findById(req.params.id).populate('juegoId');
        if (!resena) return res.status(404).json({ msg: 'Reseña no encontrada' });

        res.status(200).json(resena);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener la reseña' });
    }
};

exports.actualizarResena = async (req, res) => {
    try {
        const resena = await Resena.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!resena) return res.status(404).json({ msg: 'Reseña no encontrada' });

        res.status(200).json(resena);
    } catch (error) {
        res.status(400).json({ error: 'Error al actualizar reseña', details: error.message });
    }
};

exports.eliminarResena = async (req, res) => {
    try {
        const resena = await Resena.findByIdAndDelete(req.params.id);
        if (!resena) return res.status(404).json({ msg: 'Reseña no encontrada' });

        res.status(200).json({ msg: 'Reseña eliminada' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar reseña' });
    }
};

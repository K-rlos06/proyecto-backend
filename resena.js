const mongoose = require('mongoose');
const { Schema } = mongoose;

const resenaSchema = new Schema({
    juegoId: {
        type:  mongoose.Schema.Types.ObjectId,  
        ref: 'Juego',                  
        required: true
    },

    puntuacion: {
        type: Number,
        required: true,
        min: 1,
        max: 100
    },

    texto: {
        type: String,
        required: [true, 'el texto de la reseña es obligatorio']
    },

    autor: {
        type: String,
        default: 'usuario GameTracker'
    }

}, { 
    timestamps: true
});

module.exports = mongoose.model('Resena', resenaSchema);

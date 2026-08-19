const mongoose = require('mongoose'); 
const gastoSchema = new mongoose.Schema(
    { 
        nombre: { type: String, required: true }, 
        cantidad: { type: Number, required: true }, 
        categoria: { type: String, required: true, enum: 
            ['Alimentación', 'Transporte', 'Ocio', 'Vivienda', 'Salud', 'Otros'] 
        }, 
        fecha: { type: Date, default: Date.now } 
    }); 
        module.exports = mongoose.model('Gasto', gastoSchema);
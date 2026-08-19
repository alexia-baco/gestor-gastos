const express = require('express'); 
const router = express.Router(); 
const Gasto = require('../models/Gasto'); 

// Crear un gasto nuevo 
router.post('/', async (req, res) => 
    { try { 
        const nuevoGasto = new Gasto(req.body);
        const gastoGuardado = await nuevoGasto.save(); 
        res.status(201).json(gastoGuardado); 
    } 
    catch (error) { res.status(400).json({ mensaje: error.message }); 
} }); 

// Obtener todos los gastos 
router.get('/', async (req, res) => 
    { try { 
        const gastos = await Gasto.find().sort({ fecha: -1 }); 
        res.json(gastos); } catch (error) { 
            res.status(500).json({ mensaje: error.message }); 
        } 
    }); 
    
// Borrar un gasto por su id 
router.delete('/:id', async (req, res) => { try 
    { 
    const gastoBorrado = await Gasto.findByIdAndDelete(req.params.id); 
    if (!gastoBorrado) { return res.status(404).json({ mensaje: 'Gasto no encontrado' 
    }); } 
    res.json({ mensaje: 'Gasto borrado correctamente' }); 
    } catch (error) { 
    res.status(500).json({ mensaje: error.message }); 
    } 
}); 

module.exports = router; 
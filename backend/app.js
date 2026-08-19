require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const gastosRoutes = require('./routes/gastos');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch((error) => console.error('Error al conectar a MongoDB:', error));

app.use('/api/gastos', gastosRoutes);

app.get('/', (req, res) => {
  res.send('El servidor del gestor de gastos funciona');
});

module.exports = app;
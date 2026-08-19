const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Gasto = require('../models/Gasto');

afterAll(async () => {
  await Gasto.deleteMany({ nombre: 'Test automático' });
  await mongoose.connection.close();
});

describe('POST /api/gastos', () => {
  it('debería crear un gasto nuevo y devolver status 201', async () => {
    const nuevoGasto = {
      nombre: 'Test automático',
      cantidad: 10,
      categoria: 'Otros'
    };

    const respuesta = await request(app)
      .post('/api/gastos')
      .send(nuevoGasto);

    expect(respuesta.statusCode).toBe(201);
    expect(respuesta.body.nombre).toBe('Test automático');
    expect(respuesta.body.cantidad).toBe(10);
  });
});

describe('GET /api/gastos', () => {
  it('debería devolver una lista de gastos', async () => {
    const respuesta = await request(app).get('/api/gastos');

    expect(respuesta.statusCode).toBe(200);
    expect(Array.isArray(respuesta.body)).toBe(true);
  });
});

describe('DELETE /api/gastos/:id', () => {
  it('debería borrar un gasto existente', async () => {
    const gastoCreado = await Gasto.create({
      nombre: 'Gasto para borrar',
      cantidad: 5,
      categoria: 'Otros'
    });

    const respuesta = await request(app).delete(`/api/gastos/${gastoCreado._id}`);

    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.mensaje).toBe('Gasto borrado correctamente');
  });
});
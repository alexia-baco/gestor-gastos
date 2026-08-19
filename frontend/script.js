const API_URL = 'http://localhost:3000/api/gastos';

const form = document.getElementById('form-gasto');
const listaGastos = document.getElementById('lista-gastos');
const ctx = document.getElementById('grafica-gastos');

let grafica = null;

async function cargarGastos() {
  const respuesta = await fetch(API_URL);
  const gastos = await respuesta.json();

  pintarLista(gastos);
  pintarGrafica(gastos);
}

function pintarLista(gastos) {
  listaGastos.innerHTML = '';

  gastos.forEach((gasto) => {
    const item = document.createElement('li');
    item.textContent = `${gasto.nombre} — ${gasto.cantidad}€ (${gasto.categoria})`;

    const botonBorrar = document.createElement('button');
    botonBorrar.textContent = 'Borrar';
    botonBorrar.addEventListener('click', () => borrarGasto(gasto._id));

    item.appendChild(botonBorrar);
    listaGastos.appendChild(item);
  });
}

function pintarGrafica(gastos) {
  const totalesPorCategoria = {};

  gastos.forEach((gasto) => {
    if (!totalesPorCategoria[gasto.categoria]) {
      totalesPorCategoria[gasto.categoria] = 0;
    }
    totalesPorCategoria[gasto.categoria] += gasto.cantidad;
  });

  const categorias = Object.keys(totalesPorCategoria);
  const totales = Object.values(totalesPorCategoria);

  if (grafica) {
    grafica.destroy();
  }

  grafica = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: categorias,
      datasets: [{
        data: totales,
        backgroundColor: ['#43cd7e', '#3498db', '#e74c3c', '#f1c40f', '#9b59b6', '#95a5a6']
      }]
    }
  });
}

async function crearGasto(datosGasto) {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosGasto)
  });
}

async function borrarGasto(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  cargarGastos();
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const nuevoGasto = {
    nombre: document.getElementById('nombre').value,
    cantidad: parseFloat(document.getElementById('cantidad').value),
    categoria: document.getElementById('categoria').value
  };

  await crearGasto(nuevoGasto);
  form.reset();
  cargarGastos();
});

cargarGastos();
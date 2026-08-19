# 💰 Gestor de Gastos Personales

Aplicación **Full-Stack** para el registro y visualización de gastos personales, con backend testeado automáticamente y gráficas interactivas por categoría.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=flat&logo=jest&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat&logo=chart.js&logoColor=white)
![Tests](https://github.com/alexia-baco/gestor-gastos/actions/workflows/tests.yml/badge.svg)

---

## 📑 Índice

- [Sobre el proyecto](#-sobre-el-proyecto)
- [Tecnologías](#-tecnologías)
- [Testing](#-testing)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Cómo ejecutarlo en local](#-cómo-ejecutarlo-en-local)
- [Funcionalidades](#-funcionalidades)
- [Autora](#-autora)

---

## 🚀 Sobre el proyecto

**Gestor de Gastos Personales** permite registrar gastos con nombre, cantidad y categoría, y visualizar de un vistazo en qué se va el dinero mediante una gráfica interactiva. El proyecto nace con un objetivo concreto: reforzar un backend con **tests automatizados**, algo que no estaba cubierto en mis proyectos anteriores.

## 🛠 Tecnologías

| Capa | Tecnología |
|---|---|
| **Backend** | Node.js · Express |
| **Base de datos** | MongoDB Atlas (Mongoose) |
| **Testing** | Jest · Supertest |
| **Frontend** | HTML5 · CSS3 · JavaScript (Vanilla) |
| **Gráficas** | Chart.js |

## ✅ Testing

El backend cuenta con una suite de tests automatizados que cubre las tres rutas principales de la API:

- Creación de un gasto nuevo (`POST /api/gastos`)
- Listado de gastos (`GET /api/gastos`)
- Borrado de un gasto (`DELETE /api/gastos/:id`)

Los tests usan una base de datos real de MongoDB Atlas y limpian automáticamente los datos de prueba al finalizar (`afterAll`), sin dejar rastro en la base de datos.

Para ejecutarlos:

```bash
cd backend
npm test
```

## 📂 Estructura del proyecto

gestor-gastos/

├── backend/

│ ├── models/ # Esquema de Mongoose (Gasto)

│ ├── routes/ # Rutas de la API REST

│ ├── tests/ # Tests con Jest + Supertest

│ ├── app.js # Configuración de la app Express

│ ├── server.js # Punto de entrada del servidor

│ └── .env.example # Variables de entorno necesarias

└── frontend/

├── index.html

├── style.css

└── script.js


## 🚀 Cómo ejecutarlo en local

1. Clona el repositorio

```bash
git clone https://github.com/alexia-baco/gestor-gastos.git
cd gestor-gastos
```

2. Instala las dependencias del backend

```bash
cd backend
npm install
```

3. Crea un archivo `.env` dentro de `backend` con tu propia base de datos de MongoDB (usa `.env.example` como referencia):

MONGODB_URI=tu_cadena_de_conexion
PORT=3000


4. Arranca el servidor

```bash
npm run dev
```

5. Abre `frontend/index.html` con la extensión Live Server de VS Code

## ✨ Funcionalidades

- API REST completa para gestionar gastos (crear, listar, borrar)
- Suite de tests automatizados con Jest y Supertest, con limpieza de datos tras cada ejecución
- Gráfica de tipo donut construida con Chart.js, actualizada en tiempo real por categoría de gasto
- Formulario de creación con validación de campos y categorías predefinidas
- Listado dinámico de gastos con opción de borrado individual

## 👤 Autora

**Alexia Baco Olivares**
Estudiante del CFGS en Desarrollo de Aplicaciones Web (DAW) y desarrolladora apasionada por el frontend y el backend. Actualmente en búsqueda activa de oportunidades y primeras experiencias como Junior Web Developer en el área de Barcelona para seguir creciendo profesionalmente en el sector tecnológico.

- LinkedIn: https://www.linkedin.com/in/alexiabaco/
- Portfolio: https://alexia-baco.github.io/portfolio/

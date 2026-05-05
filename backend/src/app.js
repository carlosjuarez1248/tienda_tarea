//archivo principal del servidor
//Configurar express 
require ("dotenv").config();
const express = require('express');
const helmet = require('helmet'); // seguridad proteger http
const cors = require('cors'); // permitir conectar frontend / backend

//inicializar la app 
const app = express();

//middleware para leer json(APIS)
app.use(express.json());
app.use(cors()); //seguridad basica 
app.use(helmet()); //seguridad

//rutas
const routes = require('./routes');
const CategoriasRoutes = require('./routes/categoriasRoutes');
const ProductosRoutes = require('./routes/productosRoutes');
app.use('/api',routes);
app.use('/api/categorias',CategoriasRoutes);
app.use('/api/productos',ProductosRoutes);


//Ruta de prueba
app.get('/', (req,res)=>{
  res.send("API funcionando");
});

//Para usar en el server.js 
module.exports = app;
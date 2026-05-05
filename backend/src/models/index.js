const User = require('../models/User');
const Productos = require('../models/Productos');
const Categorias = require('../models/Categorias');

//Categoria tiene muchos productos
Categorias.hasMany(Productos);

//Productos pertenece a una sola categoria
Productos.belongsTo(Categorias);

//Usuario crea productos
User.hasMany(Productos);
Productos.belongsTo(User);

module.exports={
    User,
    Productos,
    Categorias
};
const { Categorias } = require('../models');


//Crear Categorias
exports.createCategorias = async (req, res)=>{
    const categoria = await Categorias.create(req.body);
    res.json(categoria);
};

//Listar Categorias
exports.getCategorias = async (req, res)=>{
    const categorias = await Categorias.findAll();
    res.json(categorias);
};


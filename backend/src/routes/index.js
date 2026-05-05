const express = require('express');
const router = express.Router();

//importar controladores
const auth = require('../controllers/authController');
//const task = require('../controllers/taskController');
const verificarToken = require('../middlewares/auth');

//Rutas de autenticacion
router.post('/register', auth.register);
router.post('/login', auth.login);

//Rutas protegidas


module.exports = router;
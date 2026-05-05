//Conexion a base de datos
//Importamos sequelize
const {Sequelize} = require('sequelize');

//Crear conexion a mysql
const sequelize = new Sequelize(
        process.env.DB_NAME, //nombre de la base de datos
        process.env.DB_USER, //usuario de la base de datos
        process.env.DB_PASSWORD, //contraseña de la base de datos
        {
            host:process.env.DB_HOST, //host de la base de datos
            dialect: 'mysql' //tipo de base de datos
        }
    );

//probar la conexion
sequelize.authenticate()
.then(()=>console.log('Conexion Exitosa a la base de datos'))
.catch(err => console.error('Error de conexion a la base de datos:',err));

sequelize.sync({alter:true})
.then(()=>{
    console.log('Base de datos sincronizada')
})
.catch((error)=>{
    console.error('Error al sincronizar la base de datos',error);
});

//xportar la conexion
module.exports = sequelize;
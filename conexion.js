var sequelize = require('sequelize');
var citaModelo = require('./models/cita')

// conexion a la base de datos
const conexion = new sequelize('veterinaria', '2zSLVf1bXn19NbT.root', 'dV1a0OZCTvGLJGfP', {
    host: 'gateway01.us-west-2.prod.aws.tidbcloud.com',
    port: 4000,
    dialect: 'mysql',
    dialectOptions: {
        ssl: {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: true
        }
    }
})

const cita = citaModelo(conexion)


conexion.sync({ force: false })
    .then(() => {
        console.log('Conexion exitosa con la BD')
    })
    .catch((e) => {
        console.log('Error en la conexion: ' + e)
    })

module.exports = {
    cita
}
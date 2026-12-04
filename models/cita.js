var sequelize = require('sequelize');

module.exports = (conexion) => {
    const CitaSchema = conexion.define('cita', {
        idCita: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreMascota: {
            type: sequelize.STRING
        },
        especie: {
            type: sequelize.STRING
        },
        edad: {
            type: sequelize.INTEGER
        },
        nombreDueno: {
            type: sequelize.STRING
        },
        fecha: {
            type: sequelize.DATEONLY
        },
        hora: {
            type: sequelize.TIME
        },
        motivo: {
            type: sequelize.STRING
        }
    });
    return CitaSchema;
};
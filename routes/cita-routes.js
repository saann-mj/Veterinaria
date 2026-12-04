var router = require('express').Router()
var { cita } = require('../conexion')

// ruta raiz
router.get('/', (req, res) => {
    res.render('pages/index')
})

//ruta nosotros
router.get('/nosotros', (req, res) => {
    res.render('pages/nosotros')
})

//ruta para la pagina de insertar
router.get('/insertarCita', (req, res) => {
    res.render('pages/insertarCita')
})

//ruta para insertar
router.post('/guardarCita', (req, res) => {
    cita.create(req.body)
        .then(() => {
            console.log('Se inserto correctamente')
            res.redirect('/listarCita')
        })
        .catch((e) => {
            console.log('Error al insertar: '+e)
        })
})

//rut para obtener todas las citas
router.get('/listarCita', (req, res) => {
    cita.findAll()
        .then((data) => {
            res.render('pages/listarCita', { citas:data})
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e)
        })
})

//ruta obtener una cita por su id
router.get('/buscarCita/:idCita', (req, res) => {
    cita.findAll({
        where: {
            idCita: req.params.idCita
        }
    })
        .then((data) => {
            res.render('pages/modificarCita', { citas: data })
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e)
        })
})

//ruta para modificar una cita
router.post('/modificarCita', (req, res) => {
    var idCita = req.body.idCita;
    const citaModificada = {
        nombreMascota: req.body.nombreMascota,
        especie: req.body.especie,
        edad: req.body.edad,
        nombreDueno: req.body.nombreDueno,
        fecha: req.body.fecha,
        hora: req.body.hora,
        motivo: req.body.motivo
    }
    cita.update(citaModificada, {
        where: {
            idCita: idCita
        }
    })
        .then(() => {
            console.log('Se modifico correctamente la cita')
            res.redirect('/listarCita')
        })
        .catch((e) => {
            console.log('Error al modificar: ' + e)
        })
})

//ruta para eliminar
router.get('/eliminarCita/:idCita', (req, res) => {
    cita.destroy({
        where: {
            idCita: req.params.idCita
        }
    })
        .then(() => {
            console.log('Se elimino correctamente la cita')
            res.redirect('/listarCita')
        })
        .catch((e) => {
            console.log('Error al eliminar: ' + e)
        })
})
module.exports = router;
const express = require('express');
const router = express.Router();
const backupController = require('../controllers/backupController');
const { backupEnabled } = require('../config/env');

// Middleware: Solo Admin
const esAdmin = (req, res, next) => {
    if (req.session.usuario && req.session.usuario.rol === 'admin') {
        return next();
    }
    req.flash('mensajeError', 'Acceso denegado');
    return res.redirect('/');
};

const habilitado = (req, res, next) => {
    if (backupEnabled(process.env)) {
        return next();
    }
    req.flash('mensajeError', 'El respaldo está desactivado en este entorno');
    return res.redirect('/config');
};

// Ruta de descarga
router.get('/descargar', esAdmin, habilitado, backupController.descargar);

module.exports = router;
import { obtenerPorcentajeAprobadoService, obtenerPorcentajeFechasService, obtenerBorradoresService, obtenerRendimientoPorPreguntaService, obtenerUltimoExamenAplicadoService, obtenerCalificacionesYResumenService,  } from "../services/dashboard.js";


export const obtenerPorcentajeAprobados = async(req, res) => {
    // admin: su carrera (query o token); superadmin: todas si no envía carrera
    const carrera = req.query.carrera || (req.role === 'superadmin' ? undefined : req.carrera)
    try {
        const { status, ok , msg, historialAprobados, porcentajes, datosInicio } = await obtenerPorcentajeAprobadoService(carrera)

        res.status(status).json({
            ok,
            msg,
            historialAprobados,
            porcentajes,
            datosInicio
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error en el servidor'
        })
    }
}

export const obtenerPorcentajeFechas = async(req, res) => {
    // admin: su carrera (query o token); superadmin: todas si no envía carrera
    const carrera = req.query.carrera || (req.role === 'superadmin' ? undefined : req.carrera)
    try {
        const { status, ok , msg, porcentajesPorFecha  } = await obtenerPorcentajeFechasService(carrera)

        res.status(status).json({
            ok,
            msg,
            porcentajesPorFecha 
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error en el servidor'
        })
    }
}

export const obtenerBorradores = async(req, res) => {
    // admin: su carrera (query o token); superadmin: todas si no envía carrera
    const carrera = req.query.carrera || (req.role === 'superadmin' ? undefined : req.carrera)
    try {
        const { status, ok , msg, borradores  } = await obtenerBorradoresService(carrera)

        res.status(status).json({
            ok,
            msg,
            borradores 
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error en el servidor'
        })
    }
}

export const obtenerRendimientoPorPregunta = async(req, res) => {
    const { fechaInicio, fechaFin } = req.query
    const { id_examen } = req.params
    try {
        const { status, ok , msg, intentos  } = await obtenerRendimientoPorPreguntaService(id_examen , fechaInicio, fechaFin)

        res.status(status).json({
            ok,
            msg,
            intentos 
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error en el servidor'
        })
    }
}

export const obtenerUltimoExamenAplicado = async(req, res) => {
    // admin: su carrera (query o token); superadmin: todas si no envía carrera
    const carrera = req.query.carrera || (req.role === 'superadmin' ? undefined : req.carrera)
    try {
        const { status, ok , msg, examen } = await obtenerUltimoExamenAplicadoService(carrera);

        res.status(status).json({
            ok,
            msg,
            examen 
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error en el servidor'
        })
    }
}

export const obtenerCalificacionesYResumen = async(req, res) => {
    const { fechaInicio, fechaFin } = req.query
    const { id_examen } = req.params
    try {
        const { status, ok , msg, calificaciones, resumen } = await obtenerCalificacionesYResumenService(id_examen , fechaInicio, fechaFin);

        res.status(status).json({
            ok,
            msg,
            calificaciones,
            resumen
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: 'Error en el servidor'
        })
    }
}
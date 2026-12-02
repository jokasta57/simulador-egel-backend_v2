import {Intento_examen, Examen} from "../models/asociaciones.js";

export const crearIntentoService = async(numero_cuenta, id_examen) => {
    try {
        const fechaHoy = new Date();
        
        const examenExistente = await Examen.findOne({where: {id_examen}});

        if(!examenExistente) {
            return {
                status: 404,
                ok: false,
                msg: "No existe un examen con este ID",
                intento: null
            }
        }

        const intento = await Intento_examen.create({
            numero_cuenta,
            id_examen,
            fecha_aplicacion: fechaHoy
        })

        return {
            status: 201,
            ok: true, 
            msg: 'Intento creado exitosamente',
            intento
        }

    } catch (error) {
        console.error('[intento]', error);
        return {
            status: 500,
            ok: false,
            msg: "Error en el servidor",
            intento: null
        }
    }
}

export const obtenerIntentoPorIdService = async(id_intento) => {
    try {
        
        const intentoExistente = await Intento_examen.findOne({where: {id_intento}});

        if(!intentoExistente) {
            return {
                status: 404,
                ok: false,
                msg: "No existe un intento con este ID",
                intento: null
            }
        }

        const intento = await Intento_examen.findOne({
            where: {
                id_intento
            },
            include: {
                model: Examen
            }
        });

        return {
            status: 201,
            ok: true, 
            msg: null,
            intento
        }

    } catch (error) {
        console.error('[intento]', error);
        return {
            status: 500,
            ok: false,
            msg: "Error en el servidor",
            intento: null
        }
    }
}

export const actualizarIntentoService = async(id_intento, calificacion) => {
    try {
        
        const intentoExistente = await Intento_examen.findOne({where: {id_intento}});

        if(!intentoExistente) {
            return {
                status: 404,
                ok: false,
                msg: "No existe un intento con este ID",
                intento: null
            }
        }

        //Verifica que haya una calificacion siempre
        const verificacionCalificacion = calificacion ? calificacion : 0;

        const intento = await Intento_examen.update({calificacion: verificacionCalificacion}, {where: {id_intento}});

        return {
            status: 201,
            ok: true, 
            msg: null,
            intento
        }

    } catch (error) {
        console.error('[intento]', error);
        return {
            status: 500,
            ok: false,
            msg: "Error en el servidor",
            intento: null
        }
    }
}
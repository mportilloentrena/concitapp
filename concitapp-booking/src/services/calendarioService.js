
/* Importamos la URL base de la API */
import { API_URL } from './api'

/* Primera consulta: obtener los días disponibles del backend */
export const obtenerDiasDisponibles = async () => {

    /* Realizamos una petición GET al endpoint de fechas disponibles */
    const respuesta = await fetch(`${API_URL}/fechas-disponibles`)

    /* Comprobamos si la petición se ha realizado correctamente */
    if (!respuesta.ok) {
        throw new Error('Error al obtener las fechas disponibles')
    }

    /* Convertimos la respuesta del backend a formato JSON */
    const datos = await respuesta.json()

    /* Convertimos la lista de fechas en un objeto para el calendario */
    return Object.fromEntries(
        datos.fechasDisponibles.map((fecha) => [fecha, true])
    )
}

/* Segunda consulta: obtener los horarios disponibles de una fecha */
export const obtenerHorariosDisponibles = async (fecha) => {

    /* Realizamos una petición GET enviando la fecha seleccionada */
    const respuesta = await fetch(
        `${API_URL}/horas-disponibles?fecha=${fecha}`
    )

    /* Comprobamos si la petición se ha realizado correctamente */
    if (!respuesta.ok) {
        throw new Error('Error al obtener los horarios disponibles')
    }

    /* Convertimos la respuesta del backend a formato JSON */
    const datos = await respuesta.json()

    /* Devolvemos la lista de horarios disponibles */
    return datos.horasDisponibles
}

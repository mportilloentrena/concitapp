/* Importamos la URL base de la API */
import { API_URL } from './api'

/* Función para enviar los datos de una cita al backend */
export const crearCita = async (datosCita) => {

    /* Realizamos una petición POST al endpoint de citas */
    const respuesta = await fetch(`${API_URL}/citas`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datosCita)
    })

    /* Comprobamos si la petición se ha realizado correctamente */
    if (!respuesta.ok) {
        throw new Error('Error al crear la cita')
    }

    /* Convertimos la respuesta del backend a formato JSON */
    const datos = await respuesta.json()

    /* Devolvemos los datos recibidos */
    return datos
}

/* Importamos la URL base de la API */
import { API_URL } from './api'

/* Función para consultar los servicios disponibles */
export const obtenerServicios = async () => {

  /* Realizamos una petición GET al endpoint de servicios */
  const respuesta = await fetch(`${API_URL}/servicios`)

  /* Comprobamos si la petición se ha realizado correctamente */
  if (!respuesta.ok) {
    throw new Error('Error al obtener los servicios')
  }

  /* Convertimos la respuesta del backend a formato JSON */
  const datos = await respuesta.json()

  /* Devolvemos la lista de servicios */
  return datos.servicios
}

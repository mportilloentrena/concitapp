
/* Importamos los estilos generales de la aplicación */
import './App.css'

/* Importamos las herramientas de React que necesitamos */
import { useState, useEffect } from 'react'

/* Importamos los datos de configuración del negocio */
import negocio from './negocio'

/* Importamos las páginas */
import InicioPage from "./pages/inicio/InicioPage";
import ServiciosPage from './pages/servicios/ServiciosPage'
import FechaPage from './pages/fecha/FechaPage'
import DatosClientePage from './pages/datos-cliente/DatosClientePage'
import ConfirmacionPage from './pages/confirmacion/ConfirmacionPage'


/* Importamos las funciones que proporcionan los datos */
import { obtenerServicios } from './services/serviciosService'

/* Funciones para consultar los días y horarios disponibles */
import {
  obtenerDiasDisponibles,
  obtenerHorariosDisponibles
} from './services/calendarioService'


function App() {

  /* Controla qué pantalla está viendo el cliente */
  const [pantalla, setPantalla] = useState('inicio')

  /* Guarda los datos del cliente cuando confirma la reserva */
  const [datosCliente, setDatosCliente] = useState(null)

  /* Guarda los servicios disponibles del negocio */
  const [servicios, setServicios] = useState([])

  /* Guarda los días que tienen disponibilidad */
  const [diasDisponibles, setDiasDisponibles] = useState({})

  /* Guarda los horarios disponibles del día seleccionado */
  const [horariosDisponibles, setHorariosDisponibles] = useState([])

  /* Guarda la hora que selecciona el cliente */
  const [horaSeleccionada, setHoraSeleccionada] = useState(null)

  /* Guarda el servicio que ha elegido el cliente */
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null)

  /* Guarda la fecha que selecciona el cliente en el calendario */
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null)


  /* Cargamos los servicios y los días disponibles al iniciar la aplicación */
  useEffect(() => {

    const datos = obtenerServicios()
    setServicios(datos)

    /* Obtenemos el año y el mes actuales */
    const hoy = new Date()

    const mesActual = `${hoy.getFullYear()}-${String(
      hoy.getMonth() + 1
    ).padStart(2, '0')}`

    /* Cargamos los días disponibles del mes actual */
    const datosDias = obtenerDiasDisponibles(mesActual)
    setDiasDisponibles(datosDias)

  }, [])


  /* Cargamos los horarios cuando el cliente selecciona una fecha */
  useEffect(() => {

    /* Borramos la hora anterior cuando cambia la fecha */
    setHoraSeleccionada(null)

    /* Si todavía no hay una fecha seleccionada, no hacemos nada */
    if (!fechaSeleccionada) {
      setHorariosDisponibles([])
      return
    }

    /* Convertimos la fecha seleccionada al formato AAAA-MM-DD */
    const fechaTexto = [
      fechaSeleccionada.getFullYear(),
      String(fechaSeleccionada.getMonth() + 1).padStart(2, '0'),
      String(fechaSeleccionada.getDate()).padStart(2, '0')
    ].join('-')

    /* Consultamos los horarios disponibles para esa fecha */
    const horarios = obtenerHorariosDisponibles(fechaTexto)

    setHorariosDisponibles(horarios)

  }, [fechaSeleccionada])


  return (

    /* Contenedor principal de toda la aplicación */
    <div className="pagina-reservas">

      {/* CABECERA COMÚN A TODAS LAS PANTALLAS */}
      <header className="cabecera">

        <div className="identidad-negocio">
          <h1>{negocio.nombre}</h1>
          <p>{negocio.subtitulo}</p>
        </div>

        <nav className="menu-principal">
          <a href="#inicio">HOME</a>
          <a href="#servicios">SERVICIOS</a>
          <a href="#contacto">CONTACTO</a>
          <a href="#ubicacion">UBICACIÓN</a>
        </nav>

      </header>


      {/* CONTENIDO DE LA PANTALLA SELECCIONADA */}
      <main className={`pantalla-${pantalla}`}>

        {/* PANTALLA 1: portada del negocio */}
        {pantalla === 'inicio' && (
          <InicioPage irA={setPantalla} />
        )}


        {/* PANTALLA 2: selección del servicio */}
        {pantalla === 'servicios' && (
          <ServiciosPage
            servicios={servicios}
            seleccionarServicio={(servicio) => {
              setServicioSeleccionado(servicio)
              setFechaSeleccionada(null)
              setPantalla('fecha')
            }}
          />
        )}


        {/* PANTALLA 3: selección de fecha y hora */}
        {pantalla === 'fecha' && (
          <FechaPage
            diasDisponibles={diasDisponibles}
            fechaSeleccionada={fechaSeleccionada}
            setFechaSeleccionada={setFechaSeleccionada}
            horariosDisponibles={horariosDisponibles}
            horaSeleccionada={horaSeleccionada}
            setHoraSeleccionada={setHoraSeleccionada}
            irA={setPantalla}
            alCambiarMes={() => {
              setFechaSeleccionada(null)
              setHoraSeleccionada(null)
            }}
          />
        )}

        {/* PANTALLA 4: datos del cliente */}
        {pantalla === 'datos' && (
          <DatosClientePage
            fechaSeleccionada={fechaSeleccionada}
            horaSeleccionada={horaSeleccionada}
            servicioSeleccionado={servicioSeleccionado}
            irA={setPantalla}
            alConfirmar={(datos) => {
              setDatosCliente(datos)
              setPantalla('confirmacion')
            }}
          />
        )}

        {/* PANTALLA 5: confirmación de la reserva */}
        {pantalla === 'confirmacion' && (
          <ConfirmacionPage
            fechaSeleccionada={fechaSeleccionada}
            horaSeleccionada={horaSeleccionada}
            servicioSeleccionado={servicioSeleccionado}
            datosCliente={datosCliente}
          />
        )}

      </main>


      {/* FRANJA INFERIOR COMÚN A TODAS LAS PANTALLAS */}
      <div className="franja-decorativa">
        TU TIEMPO, A TU MANERA
      </div>

    </div>

  )
}

/* Exportamos App para que pueda utilizarse desde el punto de entrada */
export default App

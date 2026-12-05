
/* Importamos los estilos generales de la aplicación */
import './App.css'

/* Importamos las herramientas de React que necesitamos */
import { useState, useEffect } from 'react'

/* Importamos las herramientas de React Router */
import { Link, Routes, Route, useNavigate, useLocation } from 'react-router-dom'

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

  /* Herramienta para navegar entre las páginas */
  const navigate = useNavigate()

  /* Obtenemos la dirección actual del navegador */
  const location = useLocation()

  /* Guarda los datos del cliente cuando confirma la reserva */
  const [datosCliente, setDatosCliente] = useState(null)

  /* Guarda el localizador devuelto por el backend */
  const [localizador, setLocalizador] = useState(null)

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

    /* Consultamos los servicios al backend */
    obtenerServicios()
      .then((datos) => {

        /* Guardamos los servicios recibidos */
        setServicios(datos)

      })
      .catch((error) => {

        /* Mostramos el error si falla la consulta */
        console.error('Error al cargar los servicios:', error)

      })

    /* Consultamos los días disponibles al backend */
    obtenerDiasDisponibles()
      .then((datosDias) => {

        /* Guardamos las fechas recibidas */
        setDiasDisponibles(datosDias)

      })
      .catch((error) => {

        /* Mostramos el error si falla la consulta */
        console.error('Error al cargar los días disponibles:', error)

      })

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
    obtenerHorariosDisponibles(fechaTexto)
      .then((horarios) => {

        /* Guardamos los horarios recibidos */
        setHorariosDisponibles(horarios)

        /* Comprobamos qué horarios llegan desde el backend */
        console.log('Horarios recibidos:', horarios)
        console.log('Tipo de los horarios:', typeof horarios[0])

      })
      .catch((error) => {

        /* Mostramos el error si falla la consulta */
        console.error('Error al cargar los horarios disponibles:', error)
        setHorariosDisponibles([])

      })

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

        {/* Menú principal de navegación */}
        <nav className="menu-principal">

          {/* Enlace a la página de inicio */}
          <Link to="/">HOME</Link>

          {/* Enlace a la selección de servicios */}
          <Link to="/servicios">SERVICIOS</Link>

          {/* Enlaces a las secciones de contacto y ubicación */}
          <a href="#contacto">CONTACTO</a>
          <a href="#ubicacion">UBICACIÓN</a>

        </nav>

      </header>


      {/* CONTENIDO DE LAS PÁGINAS SEGÚN LA RUTA ACTUAL */}
      <main className={`pantalla-${location.pathname === '/' ? 'inicio' : location.pathname.slice(1)}`}>

        {/* Definimos las rutas de las diferentes páginas */}
        <Routes>

          {/* PÁGINA 1: portada del negocio */}
          <Route
            path="/"
            element={
              <InicioPage irA={() => navigate('/servicios')} />
            }
          />

          {/* PÁGINA 2: selección del servicio */}
          <Route
            path="/servicios"
            element={
              <ServiciosPage
                servicios={servicios}
                seleccionarServicio={(servicio) => {
                  setServicioSeleccionado(servicio)
                  setFechaSeleccionada(null)
                  navigate('/fecha')
                }}
              />
            }
          />

          {/* PÁGINA 3: selección de fecha y hora */}
          <Route
            path="/fecha"
            element={
              <FechaPage
                diasDisponibles={diasDisponibles}
                fechaSeleccionada={fechaSeleccionada}
                setFechaSeleccionada={setFechaSeleccionada}
                horariosDisponibles={horariosDisponibles}
                horaSeleccionada={horaSeleccionada}
                setHoraSeleccionada={setHoraSeleccionada}
                irA={(destino) => navigate(
                  destino === 'datos' ? '/datos-cliente' : `/${destino}`
                )}
                alCambiarMes={() => {
                  setFechaSeleccionada(null)
                  setHoraSeleccionada(null)
                }}
              />
            }
          />

          {/* PÁGINA 4: datos del cliente */}
          <Route
            path="/datos-cliente"
            element={
              <DatosClientePage
                fechaSeleccionada={fechaSeleccionada}
                horaSeleccionada={horaSeleccionada}
                servicioSeleccionado={servicioSeleccionado}
                irA={(destino) => navigate(`/${destino}`)}

                /* Guardamos los datos del cliente y el localizador de la cita */
                alConfirmar={(datos, localizadorRecibido) => {
                  setDatosCliente(datos)
                  setLocalizador(localizadorRecibido)
                  navigate('/confirmacion')
                }}
              />
            }
          />

          {/* PÁGINA 5: confirmación de la reserva */}
          <Route
            path="/confirmacion"
            element={
              <ConfirmacionPage
                fechaSeleccionada={fechaSeleccionada}
                horaSeleccionada={horaSeleccionada}
                servicioSeleccionado={servicioSeleccionado}
                datosCliente={datosCliente}
                localizador={localizador}
              />
            }
          />

        </Routes>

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

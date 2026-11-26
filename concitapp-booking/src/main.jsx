/* Importamos StrictMode de React */
import { StrictMode } from 'react'

/* Importamos createRoot para iniciar la aplicación */
import { createRoot } from 'react-dom/client'

/* Importamos BrowserRouter para gestionar las rutas */
import { BrowserRouter } from 'react-router-dom'

/* Importamos los estilos generales */
import './index.css'

/* Importamos el componente principal */
import App from './App.jsx'


/* Buscamos el elemento HTML con id "root"
   y mostramos nuestra aplicación dentro de él */
createRoot(document.getElementById('root')).render(

  /* StrictMode ayuda a detectar posibles problemas
     durante el desarrollo */
  <StrictMode>

    {/* BrowserRouter permite gestionar las rutas
        y la navegación de la aplicación */}
    <BrowserRouter>

      {/* Cargamos el componente principal de la aplicación */}
      <App />

    </BrowserRouter>

  </StrictMode>,

)
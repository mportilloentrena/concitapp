
/* Importamos los estilos propios de la página */
import './ConfirmacionPage.css'

/* Página que muestra la confirmación de la reserva */
function ConfirmacionPage({
    fechaSeleccionada,
    horaSeleccionada,
    servicioSeleccionado,
    datosCliente,
    localizador
}) {

    return (
        <section className="confirmacion-reserva">

            {/* Encabezado de confirmación */}
            <div className="encabezado-confirmacion">

                <div className="icono-confirmacion">
                    ✓
                </div>

                <h2>¡Tu reserva está confirmada!</h2>

                <p>Gracias por confiar en nosotros.</p>

            </div>

            {/* Tarjeta que contiene toda la información */}
            <div className="tarjeta-confirmacion">

                {/* Sección de los detalles de la cita */}
                <div className="seccion-confirmacion cita-confirmada">

                    <h3>Detalles de la cita</h3>

                    <p>
                        <strong>Servicio:</strong>{' '}
                        {servicioSeleccionado.nombre}
                    </p>

                    <p>
                        <strong>Fecha:</strong>{' '}
                        {fechaSeleccionada.toLocaleDateString('es-ES')}
                    </p>

                    <p>
                        <strong>Hora:</strong> {horaSeleccionada.substring(0, 5)}
                    </p>

                </div>

                {/* Sección del localizador de la reserva */}
                <div className="seccion-confirmacion">

                    <h3>Localizador de tu reserva</h3>

                    <p>
                        <strong>{localizador}</strong>
                    </p>

                </div>

                {/* Sección de los datos del cliente */}
                <div className="seccion-confirmacion datos-confirmados">

                    <h3>Tus datos</h3>

                    <p>
                        <strong>Nombre:</strong>{' '}
                        {datosCliente.nombre} {datosCliente.apellidos}
                    </p>

                    <p>
                        <strong>Teléfono:</strong>{' '}
                        {datosCliente.telefono}
                    </p>

                    <p>
                        <strong>Correo electrónico:</strong>{' '}
                        {datosCliente.email}
                    </p>

                </div>

                {/* Sección de comentarios, si los hay */}
                {datosCliente.comentarios && (
                    <div className="seccion-confirmacion comentarios-confirmados">

                        <h3>Comentarios</h3>

                        <p>{datosCliente.comentarios}</p>

                    </div>
                )}

            </div>

        </section>
    )
}

/* Exportamos la página para utilizarla desde App.jsx */
export default ConfirmacionPage

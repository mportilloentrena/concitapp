/* Importamos los estilos propios del formulario */
import './DatosClientePage.css'

/* Página donde el cliente introduce sus datos */
function DatosClientePage({
    fechaSeleccionada,
    horaSeleccionada,
    servicioSeleccionado,
    alConfirmar,
    irA
}) {

    /* Función que recoge y valida los datos del formulario */
    function handleSubmit(event) {

        /* Evitamos que el formulario recargue la página */
        event.preventDefault()

        /* Recogemos todos los datos introducidos */
        const datosFormulario = new FormData(event.target)

        /* Convertimos los datos en un objeto */
        const datosCliente = Object.fromEntries(datosFormulario)

        /* Convertimos día, mes y año en números */
        const dia = Number(datosCliente.dia)
        const mes = Number(datosCliente.mes)
        const anio = Number(datosCliente.anio)

        /* Creamos una fecha con los datos introducidos */
        const fechaNacimiento = new Date(anio, mes - 1, dia)

        /* Comprobamos que la fecha sea real */
        const fechaValida =
            fechaNacimiento.getDate() === dia &&
            fechaNacimiento.getMonth() === mes - 1 &&
            fechaNacimiento.getFullYear() === anio

        /* Si la fecha no es válida, mostramos un aviso */
        if (!fechaValida) {
            alert('Introduce una fecha de nacimiento válida.')
            return
        }

        /* Enviamos los datos a App.jsx */
        alConfirmar(datosCliente)

    }

    return (
        <section className="datos-cliente">

            {/* Contenedor que organiza el resumen y el formulario */}
            <div className="contenido-datos-cliente">

                {/* Columna izquierda: resumen de la cita */}
                <div className="columna-resumen">

                    <div className="resumen-cita">

                        <h3>Resumen de tu reserva</h3>

                        <p>
                            <strong>Servicio:</strong>{' '}
                            {servicioSeleccionado.nombre}
                        </p>

                        <p>
                            <strong>Fecha:</strong>{' '}
                            {fechaSeleccionada.toLocaleDateString('es-ES')}
                        </p>

                        <p>
                            <strong>Hora:</strong> {horaSeleccionada}
                        </p>

                        {/* Botón para volver a cambiar la fecha o la hora */}
                        <button
                            type="button"
                            className="boton-volver-fecha"
                            onClick={() => irA('fecha')}
                        >
                            ← Cambiar fecha u hora
                        </button>

                    </div>

                </div>

                {/* Columna derecha: formulario de datos */}
                <div className="columna-formulario">

                    <h2>Tus datos</h2>
                    <p>Completa tus datos para continuar con la reserva.</p>

                    <form className="formulario-cliente" onSubmit={handleSubmit}>

                        {/* Nombre */}
                        <label>
                            Nombre *
                            <input type="text" name="nombre" required />
                        </label>

                        {/* Apellidos */}
                        <label>
                            Apellidos *
                            <input type="text" name="apellidos" required />
                        </label>

                        {/* Teléfono */}
                        {/* Teléfono */}
                        <label>
                            Teléfono *
                            <input
                                type="tel"
                                name="telefono"
                                pattern="[0-9]{9}"
                                title="Introduce un teléfono de 9 cifras"
                                required
                            />
                        </label>

                        {/* Correo electrónico */}
                        <label>
                            Correo electrónico *
                            <input type="email" name="email" required />
                        </label>

                        {/* Fecha de nacimiento */}
                        {/* Fecha de nacimiento */}
                        <label>
                            Fecha de nacimiento *
                            <div className="fecha-nacimiento">

                                {/* Día */}
                                <input
                                    type="number"
                                    name="dia"
                                    placeholder="Día"
                                    min="1"
                                    max="31"
                                    required
                                />

                                {/* Mes */}
                                <select name="mes" defaultValue="" required>
                                    <option value="" disabled>Mes</option>
                                    <option value="1">Enero</option>
                                    <option value="2">Febrero</option>
                                    <option value="3">Marzo</option>
                                    <option value="4">Abril</option>
                                    <option value="5">Mayo</option>
                                    <option value="6">Junio</option>
                                    <option value="7">Julio</option>
                                    <option value="8">Agosto</option>
                                    <option value="9">Septiembre</option>
                                    <option value="10">Octubre</option>
                                    <option value="11">Noviembre</option>
                                    <option value="12">Diciembre</option>
                                </select>

                                {/* Año */}
                                <select name="anio" defaultValue="" required>
                                    <option value="" disabled>Año</option>
                                    {Array.from(
                                        { length: new Date().getFullYear() - 1900 + 1 },
                                        (_, i) => new Date().getFullYear() - i
                                    ).map(anio => (
                                        <option key={anio} value={anio}>
                                            {anio}
                                        </option>
                                    ))}
                                </select>

                            </div>
                        </label>

                        {/* Comentarios opcionales */}
                        <label>
                            Comentarios
                            <textarea name="comentarios" rows="4" />
                        </label>

                        {/* Botón para confirmar la reserva */}
                        <button type="submit" className="boton-confirmar">
                            Confirmar
                        </button>

                    </form>

                </div>

            </div>

        </section>
    )
}

/* Exportamos la página para utilizarla desde App.jsx */
export default DatosClientePage
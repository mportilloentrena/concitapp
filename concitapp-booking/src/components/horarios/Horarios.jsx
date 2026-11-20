
/* Importamos los estilos propios de los horarios */
import './Horarios.css'

/* Componente que muestra y permite seleccionar los horarios */
function Horarios({
    horariosDisponibles,
    horaSeleccionada,
    setHoraSeleccionada
}) {

    /* Si no hay horarios, mostramos un mensaje */
    if (horariosDisponibles.length === 0) {
        return (
            <div className="seleccion-horarios">
                <h3>Horarios disponibles</h3>
                <p>No hay horarios disponibles para este día.</p>
            </div>
        )
    }

    return (
        <div className="seleccion-horarios">

            <h3>Horarios disponibles</h3>

            <div className="lista-horarios">

                {/* Mostramos cada horario como un botón seleccionable */}
                {horariosDisponibles.map((horario) => (

                    <button
                        key={horario.hora}
                        className={
                            horaSeleccionada === horario.hora
                                ? 'hora-seleccionada'
                                : ''
                        }
                        onClick={() => setHoraSeleccionada(horario.hora)}
                    >
                        {horario.hora}
                    </button>

                ))}

            </div>

        </div>
    )
}

/* Exportamos el componente para utilizarlo en App.jsx */
export default Horarios

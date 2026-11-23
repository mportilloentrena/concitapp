
import Calendario from '../../components/calendario/Calendario'
import Horarios from '../../components/horarios/Horarios'
import './FechaPage.css'

function FechaPage({
    diasDisponibles,
    fechaSeleccionada,
    setFechaSeleccionada,
    horariosDisponibles,
    horaSeleccionada,
    setHoraSeleccionada,
    alCambiarMes,
    irA
}) {
    return (
        <section className="seleccion-fecha">

            <h2>Selecciona fecha y hora</h2>
            <p>Elige cuándo quieres reservar tu cita.</p>

            <Calendario
                diasDisponibles={diasDisponibles}
                fechaSeleccionada={fechaSeleccionada}
                setFechaSeleccionada={setFechaSeleccionada}
                alCambiarMes={alCambiarMes}
            />

            {fechaSeleccionada && (
                <Horarios
                    horariosDisponibles={horariosDisponibles}
                    horaSeleccionada={horaSeleccionada}
                    setHoraSeleccionada={setHoraSeleccionada}
                />
            )}

            {/* Botón para continuar con la reserva */}
            {fechaSeleccionada && horaSeleccionada && (
                <button
                    className="boton-continuar"
                    onClick={() => irA('datos')}
                >
                    Continuar
                </button>
            )}

        </section>
    )
}

export default FechaPage

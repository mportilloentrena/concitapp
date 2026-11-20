
import { useState } from 'react'
/* Importamos los estilos propios del calendario */
import './Calendario.css'


const obtenerDiasDelMes = (fecha) => {
    return new Date(
        fecha.getFullYear(),
        fecha.getMonth() + 1,
        0
    ).getDate()
}

const obtenerPrimerDiaDelMes = (fecha) => {
    const dia = new Date(
        fecha.getFullYear(),
        fecha.getMonth(),
        1
    ).getDay()

    return dia === 0 ? 6 : dia - 1
}

function Calendario({
    diasDisponibles,
    fechaSeleccionada,
    setFechaSeleccionada,
    alCambiarMes
}) {

    const [mesVisible, setMesVisible] = useState(new Date())
    const diasDelMes = obtenerDiasDelMes(mesVisible)
    const primerDia = obtenerPrimerDiaDelMes(mesVisible)

    const nombreMes = mesVisible.toLocaleDateString('es-ES', {
        month: 'long',
        year: 'numeric'
    })

    const nombresDias = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

    const avanzarMes = () => {
        const hoy = new Date()

        const siguienteMes = new Date(
            mesVisible.getFullYear(),
            mesVisible.getMonth() + 1,
            1
        )

        const limite = new Date(
            hoy.getFullYear(),
            hoy.getMonth() + 1,
            1
        )

        if (siguienteMes <= limite) {
            setMesVisible(siguienteMes)
            alCambiarMes()
        }
    }

    const retrocederMes = () => {
        const hoy = new Date()

        if (
            mesVisible.getFullYear() > hoy.getFullYear() ||
            (
                mesVisible.getFullYear() === hoy.getFullYear() &&
                mesVisible.getMonth() > hoy.getMonth()
            )
        ) {
            setMesVisible(new Date(
                mesVisible.getFullYear(),
                mesVisible.getMonth() - 1,
                1
            ))

            alCambiarMes()
        }
    }

    const hoy = new Date()
    hoy.setHours(0, 0, 0, 0)

    return (
        <div className="calendario">

            <div className="navegacion-calendario">
                <button onClick={retrocederMes}>‹</button>
                <h3>{nombreMes}</h3>
                <button onClick={avanzarMes}>›</button>
            </div>

            <div className="dias-semana">
                {nombresDias.map((dia) => (
                    <span key={dia}>{dia}</span>
                ))}
            </div>

            <div className="dias-calendario">

                {Array.from({ length: primerDia }).map((_, index) => (
                    <span key={`vacio-${index}`}></span>
                ))}

                {Array.from({ length: diasDelMes }, (_, index) => {
                    const numeroDia = index + 1

                    const fecha = new Date(
                        mesVisible.getFullYear(),
                        mesVisible.getMonth(),
                        numeroDia
                    )

                    /* Construimos la fecha completa en formato AAAA-MM-DD */
                    const fechaTexto = [
                        fecha.getFullYear(),
                        String(fecha.getMonth() + 1).padStart(2, '0'),
                        String(numeroDia).padStart(2, '0')
                    ].join('-')

                    /* Comprobamos si el backend indica que ese día está disponible */
                    const diaPasado = fecha < hoy
                    const disponible = diasDisponibles[fechaTexto] === true && !diaPasado

                    const seleccionado =
                        fechaSeleccionada?.getTime() === fecha.getTime()

                    return (
                        <button
                            key={numeroDia}
                            disabled={!disponible}
                            className={`
                dia-calendario
                ${disponible ? 'dia-disponible' : 'dia-completo'}
                ${seleccionado ? 'dia-seleccionado' : ''}
              `}
                            onClick={() => setFechaSeleccionada(fecha)}
                        >
                            {numeroDia}
                        </button>
                    )
                })}

            </div>

        </div>
    )
}

export default Calendario

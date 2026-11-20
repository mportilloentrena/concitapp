
/* Disponibilidad ficticia de los días del calendario */
const disponibilidadDias = {
    '2026-11-20': true,
    '2026-11-21': true,
    '2026-11-22': false,
    '2026-11-24': true,
    '2026-11-25': false,
    '2026-11-27': true,
    '2026-11-28': true,
    '2026-11-30': true
}

/* Horarios ficticios disponibles para cada día */
const disponibilidadHoras = {
    '2026-11-20': [
        { hora: '09:00', plazasDisponibles: 2 },
        { hora: '10:00', plazasDisponibles: 4 },
        { hora: '11:00', plazasDisponibles: 1 },
        { hora: '12:00', plazasDisponibles: 3 }
    ],

    '2026-11-21': [
        { hora: '10:00', plazasDisponibles: 2 },
        { hora: '11:00', plazasDisponibles: 3 },
        { hora: '12:00', plazasDisponibles: 1 }
    ]
}

/* Primera consulta: obtener los días disponibles de un mes */
export const obtenerDiasDisponibles = (mes) => {
    return Object.fromEntries(
        Object.entries(disponibilidadDias).filter(([fecha]) => {
            return fecha.startsWith(mes)
        })
    )
}

/* Segunda consulta: obtener los horarios de una fecha */
export const obtenerHorariosDisponibles = (fecha) => {
    return disponibilidadHoras[fecha] || []
}

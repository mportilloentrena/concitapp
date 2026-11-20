
function ServiciosPage({ servicios, seleccionarServicio }) {

    return (

        <section className="seleccion-servicios">

            <h2>Selecciona un servicio</h2>
            <p>Elige el servicio que deseas reservar.</p>

            <div className="lista-servicios">

                {/* Creamos una tarjeta por cada servicio disponible */}
                {servicios.map((servicio) => (

                    <article className="tarjeta-servicio" key={servicio.id}>

                        <h3>{servicio.nombre}</h3>
                        <p>{servicio.descripcion}</p>
                        <span>{servicio.precio} €</span>

                        {/* Comunicamos qué servicio ha seleccionado el cliente */}
                        <button onClick={() => seleccionarServicio(servicio)}>
                            SELECCIONAR
                        </button>

                    </article>

                ))}

            </div>

        </section>

    )
}

/* Exportamos la página */
export default ServiciosPage

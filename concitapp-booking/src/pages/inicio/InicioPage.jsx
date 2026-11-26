
/* Importamos los datos de configuración del negocio */
import negocio from "../../negocio";

/* Importamos las imágenes de la portada y redes sociales */
import salon from '../../assets/salon-concitapp.png'
import instagram from '../../assets/instagram.png'
import pinterest from '../../assets/pinterest.png'
import tiktok from '../../assets/tiktok.png'


function InicioPage({ irA }) {

    return (

        <>
            {/* PORTADA DEL NEGOCIO */}
            <section className="portada-principal" id="inicio">

                <div className="contenido-bienvenida">

                    <h2>{negocio.bienvenida}</h2>

                    <p>{negocio.descripcion}</p>

                    {/* Pasamos a la selección de servicios */}
                    <button
                        className="boton-reserva"
                        onClick={() => irA('servicios')}
                    >
                        RESERVAR CITA
                    </button>

                </div>

                <div className="zona-imagen">

                    <div className="imagen-portada">
                        <img
                            src={salon}
                            alt="Interior de un establecimiento con decoración escocesa"
                        />
                    </div>

                    {/* Redes sociales del negocio */}
                    <div className="redes-sociales">

                        <a href="#" aria-label="Instagram">
                            <img src={instagram} alt="Instagram" />
                        </a>

                        <a href="#" aria-label="Pinterest">
                            <img src={pinterest} alt="Pinterest" />
                        </a>

                        <a href="#" aria-label="TikTok">
                            <img src={tiktok} alt="TikTok" />
                        </a>

                    </div>

                </div>

            </section>

        </>

    )
}

/* Exportamos la página */
export default InicioPage

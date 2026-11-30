import Juguete from './juguete.jsx'
import { juguetes } from '../data/juguetes.js'

export default function Catalogo() {

    return (
        <section
            id="juguetes"
            className="max-w-7xl 3xl:max-w-screen-2xl
                       mx-auto px-margen py-seccion
                       md:px-gutter md:py-seccion-amplia
                       scroll-mt-32"
        >

            {/* Cabecera del catálogo */}
            <div className="flex flex-col md:flex-row
                            md:items-end md:justify-between
                            gap-gutter mb-gutter">

                <div>

                    <span className="text-sm font-bold
                                     uppercase tracking-wide
                                     text-marca">

                        Nuestra colección

                    </span>

                    <h2 className="mt-compacto text-3xl md:text-4xl
                                   font-bold">

                        Encuentra tu próxima aventura

                    </h2>

                    <p className="mt-3 text-secundario
                                  max-w-xl leading-relaxed">

                        Juguetes para crear, aprender y descubrir.
                        Hay una aventura para cada imaginación.

                    </p>

                </div>

                <span className="text-sm font-semibold
                                 text-secundario">

                    {juguetes.length} juguetes disponibles

                </span>

            </div>

            {/* Cuadrícula responsive de juguetes */}
            <div className="grid grid-cols-1
                            md:grid-cols-2 lg:grid-cols-3
                            gap-gutter 3xl:gap-8">

                {juguetes.map(juguete => (
                    <Juguete
                        key={juguete.id}
                        nombre={juguete.nombre}
                        descripcion={juguete.descripcion}
                        precio={juguete.precio}
                        imagen={juguete.imagen}
                        categoria={juguete.categoria}
                        color={juguete.color}
                    />
                ))}

            </div>

        </section>
    )
}
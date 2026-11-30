const ventajas = [
    {
        id: 1,
        titulo: 'Creatividad sin límites',
        descripcion: 'Juguetes que estimulan la imaginación y permiten crear nuevas historias.',
        icono: '✦',
        color: 'bg-construccion'
    },
    {
        id: 2,
        titulo: 'Aprende jugando',
        descripcion: 'Descubre nuevas habilidades mientras disfrutas de tus juguetes favoritos.',
        icono: '✓',
        color: 'bg-naturaleza'
    },
    {
        id: 3,
        titulo: 'Diversión para todos',
        descripcion: 'Una colección de juguetes para compartir momentos especiales.',
        icono: '♥',
        color: 'bg-espacio'
    }
]

export default function Nosotros() {

    return (
        <section
            id="nosotros"
            className="bg-superficie py-seccion md:py-seccion-amplia
                       scroll-mt-32"
        >

            <div className="max-w-7xl 3xl:max-w-screen-2xl
                            mx-auto px-margen md:px-gutter
                            grid grid-cols-1 lg:grid-cols-2
                            items-center gap-gutter">

                {/* Presentacion de la tienda */}
                <div className="text-center lg:text-left">

                    <span className="text-sm font-bold
                                     uppercase tracking-wide
                                     text-marca">

                        Conoce ToyRust

                    </span>

                    <h2 className="mt-3 text-3xl md:text-4xl
                                   font-bold">

                        Mucho más que juguetes

                    </h2>

                    <p className="max-w-2xl mx-auto lg:mx-0 mt-margen
                                  text-secundario leading-relaxed">

                        En ToyRust creemos que jugar es la mejor
                        forma de aprender, imaginar y descubrir
                        nuevas aventuras.

                    </p>

                </div>

                {/* Ventajas de ToyRust */}
                <div className="grid grid-cols-1 gap-margen">

                    {ventajas.map(ventaja => (
                        <article
                            key={ventaja.id}
                            className="group flex flex-col sm:flex-row
                                       items-center gap-margen
                                       bg-tarjeta text-center sm:text-left
                                       border border-borde
                                       rounded-card p-gutter
                                       shadow-sm hover:shadow-lg
                                       dark:shadow-none dark:hover:border-marca
                                       motion-safe:transition-shadow"
                        >

                            {/* Icono de la ventaja */}
                            <span
                                aria-hidden="true"
                                className={`${ventaja.color}
                                            size-16 shrink-0 rounded-full
                                            flex items-center
                                            justify-center
                                            text-tinta text-3xl
                                            motion-safe:transition-transform
                                            motion-safe:group-hover:scale-105`}
                            >
                                {ventaja.icono}
                            </span>

                            <div>
                                <h3 className="text-xl font-bold
                                               group-hover:text-marca
                                               motion-safe:transition-colors">

                                    {ventaja.titulo}

                                </h3>

                                <p className="text-secundario
                                              leading-relaxed">

                                    {ventaja.descripcion}

                                </p>
                            </div>

                        </article>
                    ))}

                </div>

            </div>

        </section>
    )
}
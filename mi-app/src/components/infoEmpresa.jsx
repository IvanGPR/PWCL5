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
            className="bg-superficie py-12 md:py-20
                       scroll-mt-32"
        >

            <div className="max-w-7xl 3xl:max-w-screen-2xl
                            mx-auto px-4 md:px-gutter">

                {/* Presentación de la tienda */}
                <div className="text-center">

                    <span className="text-sm font-bold
                                     uppercase tracking-wide
                                     text-marca">

                        Conoce ToyRust

                    </span>

                    <h2 className="mt-3 text-3xl md:text-4xl
                                   font-bold">

                        Mucho más que juguetes

                    </h2>

                    <p className="max-w-2xl mx-auto mt-4
                                  text-secundario leading-relaxed">

                        En ToyRust creemos que jugar es la mejor
                        forma de aprender, imaginar y descubrir
                        nuevas aventuras.

                    </p>

                </div>

                {/* Ventajas de ToyRust */}
                <div className="grid grid-cols-1 md:grid-cols-3
                                gap-gutter mt-10">

                    {ventajas.map(ventaja => (
                        <article
                            key={ventaja.id}
                            className="group flex flex-col
                                       items-center gap-4
                                       bg-tarjeta text-center
                                       border border-borde
                                       rounded-card p-gutter
                                       shadow-sm hover:shadow-lg
                                       motion-safe:transition-shadow"
                        >

                            {/* Icono de la ventaja */}
                            <span
                                aria-hidden="true"
                                className={`${ventaja.color}
                                            size-16 rounded-full
                                            flex items-center
                                            justify-center
                                            text-tinta text-3xl
                                            motion-safe:transition-transform
                                            motion-safe:group-hover:scale-105`}
                            >
                                {ventaja.icono}
                            </span>

                            <h3 className="text-xl font-bold
                                           group-hover:text-marca
                                           motion-safe:transition-colors">

                                {ventaja.titulo}

                            </h3>

                            <p className="text-secundario
                                          leading-relaxed">

                                {ventaja.descripcion}

                            </p>

                        </article>
                    ))}

                </div>

            </div>

        </section>
    )
}
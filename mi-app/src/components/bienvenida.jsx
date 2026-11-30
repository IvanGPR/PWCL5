export default function Bienvenida() {

    return (
        <section
            id="inicio"
            className="bg-superficie scroll-mt-32"
        >

            <div className="max-w-7xl 3xl:max-w-screen-2xl
                            mx-auto px-margen py-seccion
                            md:px-gutter md:py-seccion-amplia
                            grid grid-cols-1 md:grid-cols-2
                            items-center gap-gutter">

                {/* Texto de bienvenida */}
                <div className="text-center md:text-left">

                    <span className="inline-block
                                     bg-acento text-tinta
                                     rounded-full px-margen py-compacto
                                     text-xs sm:text-sm font-bold">
                        Pequeños juguetes, grandes historias
                    </span>

                    <h1 className="mt-gutter text-3xl sm:text-4xl
                                   lg:text-5xl 3xl:text-6xl
                                   font-bold leading-tight
                                   tracking-tight">

                        La imaginación

                        <span className="block text-marca">
                            no tiene límites.
                        </span>

                    </h1>

                    <p className="max-w-xl mx-auto md:mx-0
                                  mt-gutter text-base md:text-lg
                                  text-secundario leading-relaxed">

                        Descubre un universo de colores,
                        aventuras y juguetes pensados para
                        despertar la creatividad.

                    </p>

                    {/* Enlace al catalogo */}
                    <a
                        href="#juguetes"
                        className="inline-flex items-center
                                   justify-center gap-3
                                   mt-gutter px-gutter py-3 min-h-11
                                   rounded-full font-bold
                                   bg-marca text-sobre-marca
                                   hover:bg-marca-hover
                                   focus-visible:ring-2
                                   focus-visible:ring-marca
                                   focus-visible:ring-offset-2
                                   focus-visible:ring-offset-fondo
                                   motion-safe:transition-colors"
                    >
                        Explorar juguetes
                        <span aria-hidden="true">→</span>
                    </a>

                    {/* Caracteristicas empresa */}
                    <div className="flex flex-wrap items-center
                                    justify-center md:justify-start
                                    gap-margen mt-gutter text-sm text-secundario">

                        <span>✓ Diversión para todos</span>
                        <span>✓ Aprende jugando</span>

                    </div>

                </div>

                {/* Oso de peluche */}
                <div className="flex items-center justify-center">

                    <div className="size-56 sm:size-72
                                    lg:size-80 3xl:size-96
                                    rounded-full bg-construccion
                                    flex items-center justify-center
                                    shadow-lg dark:shadow-none
                                    dark:border-2 dark:border-borde">

                        <span
                            aria-hidden="true"
                            className="text-7xl sm:text-8xl lg:text-9xl
                                    motion-safe:animate-entrada
                                    motion-safe:transition-transform
                                    motion-safe:hover:scale-105
                                    duration-300"
                        >
                            🧸
                        </span>

                    </div>

                </div>

            </div>

        </section>
    )
}
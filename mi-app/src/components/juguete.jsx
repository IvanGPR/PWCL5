export default function Juguete({
    nombre,
    descripcion,
    precio,
    imagen,
    categoria,
    color
}) {

    return (
        <article className="group flex flex-col h-full
                            bg-tarjeta border border-borde
                            rounded-card overflow-hidden
                            shadow-sm hover:shadow-xl
                            dark:shadow-none dark:hover:border-marca
                            motion-safe:transition-shadow duration-300">

            {/* Imagen del juguete */}
            <div className={`${color} relative overflow-hidden
                             h-48 sm:h-56 lg:h-64
                             flex items-center justify-center p-gutter`}>

                {/* Categoria del juguete */}
                <span className="absolute top-margen left-margen
                                 bg-fondo text-texto dark:bg-tarjeta
                                 rounded-full px-3 py-1
                                 text-xs font-bold">
                    {categoria}
                </span>

                <img
                    src={imagen}
                    alt={nombre}
                    loading="lazy"
                    className="w-full h-full object-contain
                               motion-safe:transition-transform
                               motion-safe:group-hover:scale-105
                               duration-300"
                />

            </div>

            {/* Informacion del juguete */}
            <div className="flex flex-col grow gap-compacto p-gutter">

                <h3 className="text-xl font-bold
                               group-hover:text-marca
                               motion-safe:transition-colors">

                    {nombre}

                </h3>

                <p className="text-secundario leading-relaxed">
                    {descripcion}
                </p>

                {/* Precio alineado en la parte inferior */}
                <div className="mt-auto pt-margen
                                flex items-center justify-between
                                border-t border-borde">

                    <span className="text-sm text-secundario">
                        Precio
                    </span>

                    <span className="text-2xl font-bold text-marca">
                        {precio.toFixed(2)} €
                    </span>

                </div>

            </div>

        </article>
    )
}
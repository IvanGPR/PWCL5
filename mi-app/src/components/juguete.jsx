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
                            motion-safe:transition-shadow duration-300">

            {/* Imagen del juguete */}
            <div className={`${color} relative overflow-hidden
                             h-48 sm:h-56 lg:h-64
                             flex items-center justify-center p-6`}>

                {/* Categoría del juguete */}
                <span className="absolute top-4 left-4
                                 bg-fondo text-texto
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

            {/* Información del juguete */}
            <div className="flex flex-col grow gap-3 p-gutter">

                <h3 className="text-xl font-bold
                               group-hover:text-marca
                               motion-safe:transition-colors">

                    {nombre}

                </h3>

                <p className="text-secundario leading-relaxed">
                    {descripcion}
                </p>

                {/* Precio alineado en la parte inferior */}
                <div className="mt-auto pt-4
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
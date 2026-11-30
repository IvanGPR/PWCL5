export default function PiePagina() {

    return (
        <footer className="bg-tarjeta border-t border-borde">

            <div className="max-w-7xl 3xl:max-w-screen-2xl
                            mx-auto px-4 md:px-gutter py-8
                            flex flex-col md:flex-row
                            items-center justify-between
                            gap-gutter text-center md:text-left">

                {/* Identidad de la tienda */}
                <div>

                    <span className="text-2xl font-bold text-marca">
                        ToyRust
                    </span>

                    <p className="mt-2 text-sm text-secundario">
                        Pequeños juguetes, grandes historias.
                    </p>

                </div>

                {/* Derechos de autor */}
                <p className="text-sm text-secundario">

                    2026 ToyRust. Todos los derechos reservados.

                </p>

            </div>

        </footer>
    )
}
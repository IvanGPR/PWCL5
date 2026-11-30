import { useState } from 'react'

export default function BarraNavegador() {

    const [oscuro, setOscuro] = useState(
        () => document.documentElement.classList.contains('dark')
    )

    const [menuAbierto, setMenuAbierto] = useState(false)

    /* Cambiar y guardar el tema */
    function toggleTema() {
        const nuevoTema = document.documentElement.classList.toggle('dark')

        setOscuro(nuevoTema)

        localStorage.setItem('tema', nuevoTema ? 'dark' : 'light')
    }

    /* Abrir o cerrar el menú móvil */
    function toggleMenu() {
        setMenuAbierto(!menuAbierto)
    }

    const enlaces = [
        { nombre: 'Inicio', destino: '#inicio' },
        { nombre: 'Juguetes', destino: '#juguetes' },
        { nombre: 'Nosotros', destino: '#nosotros' }
    ]

    return (
        <header className="sticky top-0 z-10
                           bg-tarjeta border-b border-borde shadow-sm">

            <nav className="max-w-7xl 3xl:max-w-screen-2xl mx-auto
                            flex flex-wrap items-center justify-between
                            gap-4 px-4 py-4 md:px-gutter">

                {/* Logotipo */}
                <a
                    href="#inicio"
                    className="flex items-center gap-2
                               text-xl sm:text-2xl font-bold text-marca
                               focus-visible:ring-2 focus-visible:ring-marca"
                >
                    <span
                        aria-hidden="true"
                        className="size-10 rounded-full
                                   flex items-center justify-center
                                   bg-acento text-tinta"
                    >
                        ✦
                    </span>

                    ToyRust
                </a>

                {/* Navegación de escritorio */}
                <ul className="hidden md:flex items-center gap-gutter">

                    {enlaces.map(enlace => (
                        <li key={enlace.destino}>

                            <a
                                href={enlace.destino}
                                className="font-semibold
                                           hover:text-marca
                                           focus-visible:ring-2
                                           focus-visible:ring-marca
                                           motion-safe:transition-colors"
                            >
                                {enlace.nombre}
                            </a>

                        </li>
                    ))}

                </ul>

                {/* Botones de navegación */}
                <div className="flex items-center gap-2">

                    {/* Botón de cambio de tema */}
                    <button
                        type="button"
                        onClick={toggleTema}
                        aria-pressed={oscuro}
                        className="min-h-11 px-3 sm:px-4
                                   rounded-full cursor-pointer
                                   bg-boton text-boton-texto
                                   text-sm font-semibold
                                   hover:opacity-80
                                   focus-visible:ring-2
                                   focus-visible:ring-marca
                                   motion-safe:transition"
                    >
                        <span aria-hidden="true">
                            {oscuro ? '☀ Claro' : '☾ Oscuro'}
                        </span>

                        <span className="sr-only">
                            Modo oscuro
                        </span>
                    </button>

                    {/* Botón del menú hamburguesa */}
                    <button
                        type="button"
                        onClick={toggleMenu}
                        aria-expanded={menuAbierto}
                        aria-controls="menu-movil"
                        aria-label={
                            menuAbierto ? 'Cerrar menú' : 'Abrir menú'
                        }
                        className="md:hidden size-11
                                   flex items-center justify-center
                                   rounded-full border border-borde
                                   text-xl cursor-pointer
                                   hover:bg-superficie
                                   focus-visible:ring-2
                                   focus-visible:ring-marca"
                    >
                        {menuAbierto ? '✕' : '☰'}
                    </button>

                </div>

                {/* Navegación móvil */}
                <ul
                    id="menu-movil"
                    className={`${menuAbierto ? 'flex' : 'hidden'}
                                md:hidden w-full flex-col gap-2
                                border-t border-borde pt-4`}
                >

                    {enlaces.map(enlace => (
                        <li key={enlace.destino}>

                            <a
                                href={enlace.destino}
                                onClick={() => setMenuAbierto(false)}
                                className="block min-h-11 px-4 py-3
                                           rounded-card font-semibold
                                           hover:bg-superficie
                                           hover:text-marca
                                           focus-visible:ring-2
                                           focus-visible:ring-marca"
                            >
                                {enlace.nombre}
                            </a>

                        </li>
                    ))}

                </ul>

            </nav>

        </header>
    )
}
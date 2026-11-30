import BarraNavegador from './components/barraNavegador.jsx'
import Bienvenida from './components/bienvenida.jsx'
import Catalogo from './components/catalogo.jsx'
import InfoEmpresa from './components/infoEmpresa.jsx'
import PieDePagina from './components/pieDePagina.jsx'

export default function App() {

    return (
        <div className="min-h-screen flex flex-col
                        bg-fondo text-texto font-display
                        motion-safe:transition-colors
                        duration-300">

            <BarraNavegador />

            <main className="grow">

                <Bienvenida />

                <Catalogo />

                <InfoEmpresa />

            </main>

            <PieDePagina />

        </div>
    )
}
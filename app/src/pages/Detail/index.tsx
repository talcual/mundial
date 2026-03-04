
import Cromo from '../../components/cromo';

function Detail() {
    return (
        <>
            <div className="container">
                <h1>Detalle del jugador</h1>
                <p>Aquí se mostrarán los detalles del jugador seleccionado.</p>
                <Cromo jugador={{nombre: "Luis Diaz", cromo: "https://http2.mlstatic.com/D_NQ_NP_643860-MCO76419744265_052024-O.webp"}} equipo="Mundo" />
            </div>
            
        </>
    )
}

export default Detail;

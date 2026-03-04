
import type { Jugador } from '../types/cromo';

function cromo(props: { jugador: Jugador, equipo: string }){
    const { jugador, equipo } = props;

    return (
        <>
            <div className="col">
                <div className="card mb-4 rounded-3 shadow-sm">
                    <div className="card-header py-3">
                        <h4 className="my-0 fw-normal">{jugador.nombre}</h4>
                        <sub>{equipo}</sub>
                    </div>
                    <div className="card-body">
                        <img src={jugador.cromo} className="img-fluid"/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default cromo;
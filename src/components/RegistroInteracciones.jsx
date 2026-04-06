import { useState } from 'react'

export const RegistroInteracciones = () => {
    const [contador, setContador] = useState(0)

    return (
        <div>
        <h2>Registro de interacciones</h2>
        <p>Cuenta: {contador}</p>
        <button onClick={() => setContador(contador + 1)}>Incrementar</button>
        <button onClick={() => setContador(0)} style={{ marginLeft: '10px' }}>
            Reiniciar
        </button>
        </div>
    )
}
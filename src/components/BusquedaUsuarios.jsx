import { useState } from 'react'

export const BusquedaUsuarios = () => {
    const [consulta, setConsulta] = useState('')

    return (
        <div>
        <h2>Búsqueda de usuarios</h2>
        <input
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Escribe un nombre"
        />
        <p>Buscando: {consulta}</p>
        </div>
    )
}
import { useEffect } from 'react'

export const RegistroSistema = () => {
    useEffect(() => {
        onsole.log('Registro de acceso: usuario ha ingresado al sistema')
    }, [])

    return (
        <div>
        <h2>Registro del sistema</h2>
        <p>Abre la consola para ver el mensaje de acceso.</p>
        </div>
    )
}
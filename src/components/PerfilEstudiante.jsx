export const PerfilEstudiante = ({ nombre, edad, carrera, carnet }) => {
    return (
        <div>
            <h2>Perfil del Estudiante</h2>
            <p>
                <strong>Nombre:</strong> {nombre}
            </p>
            <p>
                <strong>Carrera:</strong> {carrera}
            </p>
            <p>
                <strong>Edad:</strong> {edad}
            </p>
            <p>
                <strong>Carnet:</strong> {carnet}
            </p>
        </div>
    )
}
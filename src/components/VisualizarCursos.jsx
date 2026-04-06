export const CursoTarjeta = ({ nombre, docente, horario }) => (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', borderRadius: '6px' }}>
        <h3>{nombre}</h3>
        <p>Docente: {docente}</p>
        <p>Horario: {horario}</p>
    </div>
)

export const VisualizarCursos = ({ cursos }) => {
    return (
        <div>
        <h2>Cursos disponibles</h2>
        {cursos.map((curso) => (
            <CursoTarjeta
            key={curso.id}
            nombre={curso.nombre}
            docente={curso.docente}
            horario={curso.horario}
            />
        ))}
        </div>
    )
}
import './App.css'
import { PerfilEstudiante } from './components/PerfilEstudiante.jsx'
import { VisualizarCursos } from './components/VisualizarCursos.jsx'
import { RegistroInteracciones } from './components/RegistroInteracciones.jsx'
import { BusquedaUsuarios } from './components/BusquedaUsuarios.jsx'
import { RegistroSistema } from './components/RegistroSistema.jsx'

function App() {
  const cursos = [
    { id: 1, nombre: 'Matemáticas', docente: 'Prof. García', horario: 'Lunes 8:00-10:00' },
    { id: 2, nombre: 'Física', docente: 'Prof. López', horario: 'Martes 10:00-12:00' },
    { id: 3, nombre: 'Química', docente: 'Prof. Martínez', horario: 'Miércoles 14:00-16:00' }
  ]

  return (
    <main className="app-layout">
      <h1>Angel Roquel</h1>
      <PerfilEstudiante
        nombre="Angel Roquel"
        edad={18}
        carrera="Perito en Informática"
        carnet="2024082"
      />
      <VisualizarCursos cursos={cursos} />
      <RegistroInteracciones />
      <BusquedaUsuarios />
      <RegistroSistema />
    </main>
  )
}

export default App

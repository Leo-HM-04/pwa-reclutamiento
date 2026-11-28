import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/AppShell'
import ClienteShell from './components/ClienteShell'
import Presencia from './pages/Presencia'
import Dashboard from './pages/Dashboard'
import Perfiles from './pages/Perfiles'
import PerfilesPendientes from './pages/PerfilesPendientes'
import Candidatos from './pages/Candidatos'
import CargaCVs from './pages/CargaCVs'
import CarpetaPerfil from './pages/CarpetaPerfil'
import GenerarPerfilIA from './pages/GenerarPerfilIA'
import AnalizarCV from './pages/AnalizarCV'
import CrearPerfil from './pages/CrearPerfil'
import Aplicaciones from './pages/Aplicaciones'
import Preseleccionados from './pages/Preseleccionados'
import Evaluaciones from './pages/Evaluaciones'
import Psicometria from './pages/Psicometria'
import Entrevistas from './pages/Entrevistas'
import Clientes from './pages/Clientes'
import Reportes from './pages/Reportes'
import Correos from './pages/Correos'
import Placeholder from './pages/Placeholder'
import ClienteInicio from './pages/cliente/ClienteInicio'
import ClienteAprobaciones from './pages/cliente/ClienteAprobaciones'
import ClienteCandidatos from './pages/cliente/ClienteCandidatos'

export default function App() {
  return (
    <Routes>
      {/* Sitio de Presencia (público) */}
      <Route path="/" element={<Presencia />} />

      {/* Área de administrador */}
      <Route path="/admin" element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="perfiles" element={<Perfiles />} />
        <Route path="perfiles/pendientes" element={<PerfilesPendientes />} />
        <Route path="perfiles/carpeta" element={<CarpetaPerfil />} />
        <Route path="perfiles/nuevo" element={<CrearPerfil />} />
        <Route path="perfiles/ia" element={<GenerarPerfilIA />} />
        <Route path="candidatos" element={<Candidatos />} />
        <Route path="aplicaciones" element={<Aplicaciones />} />
        <Route path="preseleccionados" element={<Preseleccionados />} />
        <Route path="carga-cvs" element={<CargaCVs />} />
        <Route path="analizar-cv" element={<AnalizarCV />} />
        <Route path="evaluaciones" element={<Evaluaciones />} />
        <Route path="psicometria" element={<Psicometria />} />
        <Route path="entrevistas" element={<Entrevistas />} />
        <Route path="clientes" element={<Clientes />} />
        <Route path="reportes" element={<Reportes />} />
        <Route path="correos" element={<Correos />} />
        <Route path="*" element={<Placeholder />} />
      </Route>

      {/* Área de cliente */}
      <Route path="/cliente" element={<ClienteShell />}>
        <Route index element={<ClienteInicio />} />
        <Route path="aprobaciones" element={<ClienteAprobaciones />} />
        <Route path="candidatos" element={<ClienteCandidatos />} />
        <Route path="*" element={<Navigate to="/cliente" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Perfiles from './pages/Perfiles'
import PerfilesPendientes from './pages/PerfilesPendientes'
import Candidatos from './pages/Candidatos'
import CargaCVs from './pages/CargaCVs'
import CarpetaPerfil from './pages/CarpetaPerfil'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/perfiles" element={<Perfiles />} />
        <Route path="/perfiles/pendientes" element={<PerfilesPendientes />} />
        <Route path="/perfiles/carpeta" element={<CarpetaPerfil />} />
        <Route path="/candidatos" element={<Candidatos />} />
        <Route path="/carga-cvs" element={<CargaCVs />} />
        <Route path="*" element={<Placeholder />} />
      </Route>
    </Routes>
  )
}

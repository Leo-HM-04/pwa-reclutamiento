import {
  LayoutDashboard,
  FolderKanban,
  Clock3,
  PlusCircle,
  Sparkles,
  Users,
  Inbox,
  Star,
  FileUp,
  ScanSearch,
  ClipboardCheck,
  Brain,
  Video,
  Building2,
  BarChart3,
  Mail,
} from 'lucide-react'
import type { ComponentType } from 'react'

export type NavItem = { to: string; label: string; icon: ComponentType<{ className?: string }>; badge?: string }
export type NavGroup = { label: string | null; items: NavItem[] }

export const NAV: NavGroup[] = [
  {
    label: null,
    items: [{ to: '/', label: 'Panel', icon: LayoutDashboard }],
  },
  {
    label: 'Perfiles',
    items: [
      { to: '/perfiles', label: 'Perfiles', icon: FolderKanban, badge: '17' },
      { to: '/perfiles/pendientes', label: 'Pendientes de cliente', icon: Clock3, badge: '3' },
      { to: '/perfiles/nuevo', label: 'Crear perfil', icon: PlusCircle },
      { to: '/perfiles/ia', label: 'Generar con IA', icon: Sparkles },
    ],
  },
  {
    label: 'Candidatos',
    items: [
      { to: '/candidatos', label: 'Candidatos', icon: Users },
      { to: '/aplicaciones', label: 'Aplicaciones', icon: Inbox },
      { to: '/preseleccionados', label: 'Preseleccionados', icon: Star },
    ],
  },
  {
    label: 'CVs e IA',
    items: [
      { to: '/carga-cvs', label: 'Carga masiva de CVs', icon: FileUp },
      { to: '/analizar-cv', label: 'Analizar CV', icon: ScanSearch },
    ],
  },
  {
    label: 'Evaluación',
    items: [
      { to: '/evaluaciones', label: 'Evaluaciones', icon: ClipboardCheck },
      { to: '/psicometria', label: 'Psicometría', icon: Brain },
      { to: '/entrevistas', label: 'Entrevistas', icon: Video },
    ],
  },
  {
    label: 'Gestión',
    items: [
      { to: '/clientes', label: 'Clientes', icon: Building2 },
      { to: '/reportes', label: 'Reportes', icon: BarChart3 },
      { to: '/correos', label: 'Correos', icon: Mail },
    ],
  },
]

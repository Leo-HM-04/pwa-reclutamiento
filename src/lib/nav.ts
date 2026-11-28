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
    items: [{ to: '/admin', label: 'Panel', icon: LayoutDashboard }],
  },
  {
    label: 'Perfiles',
    items: [
      { to: '/admin/perfiles', label: 'Perfiles', icon: FolderKanban, badge: '17' },
      { to: '/admin/perfiles/pendientes', label: 'Pendientes de cliente', icon: Clock3, badge: '3' },
      { to: '/admin/perfiles/nuevo', label: 'Crear perfil', icon: PlusCircle },
      { to: '/admin/perfiles/ia', label: 'Generar con IA', icon: Sparkles },
    ],
  },
  {
    label: 'Candidatos',
    items: [
      { to: '/admin/candidatos', label: 'Candidatos', icon: Users },
      { to: '/admin/aplicaciones', label: 'Aplicaciones', icon: Inbox },
      { to: '/admin/preseleccionados', label: 'Preseleccionados', icon: Star },
    ],
  },
  {
    label: 'CVs e IA',
    items: [
      { to: '/admin/carga-cvs', label: 'Carga masiva de CVs', icon: FileUp },
      { to: '/admin/analizar-cv', label: 'Analizar CV', icon: ScanSearch },
    ],
  },
  {
    label: 'Evaluación',
    items: [
      { to: '/admin/evaluaciones', label: 'Evaluaciones', icon: ClipboardCheck },
      { to: '/admin/psicometria', label: 'Psicometría', icon: Brain },
      { to: '/admin/entrevistas', label: 'Entrevistas', icon: Video },
    ],
  },
  {
    label: 'Gestión',
    items: [
      { to: '/admin/clientes', label: 'Clientes', icon: Building2 },
      { to: '/admin/reportes', label: 'Reportes', icon: BarChart3 },
      { to: '/admin/correos', label: 'Correos', icon: Mail },
    ],
  },
]

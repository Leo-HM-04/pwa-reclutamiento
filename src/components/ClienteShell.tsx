import { NavLink, Outlet, Link } from 'react-router-dom'
import { Home, LayoutGrid, CheckSquare, Users2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from './ui'

const CLIENTE_NAV = [
  { to: '/cliente', label: 'Inicio', icon: LayoutGrid, end: true },
  { to: '/cliente/aprobaciones', label: 'Aprobaciones', icon: CheckSquare, badge: '2' },
  { to: '/cliente/candidatos', label: 'Candidatos', icon: Users2 },
]

/**
 * Shell del portal de cliente. Usa una barra superior horizontal y el acento
 * teal para distinguirse del área de administrador (que usa barra lateral y
 * acento naranja). Representa la sesión de una empresa cliente.
 */
export default function ClienteShell() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex h-16 items-center gap-3">
            <Link to="/cliente" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-teal-600 font-display text-lg font-bold text-white shadow-sm">
                B
              </span>
              <div className="leading-tight">
                <div className="font-display text-[15px] font-semibold text-ink">Bausen</div>
                <div className="text-[11px] text-muted">Portal de cliente</div>
              </div>
            </Link>

            <div className="ml-auto flex items-center gap-3">
              <Link
                to="/"
                className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-muted hover:bg-zinc-100 hover:text-ink sm:inline-flex"
                title="Ir al sitio de presencia"
              >
                <Home className="size-[18px]" />
                <span className="hidden lg:inline">Salir</span>
              </Link>
              <div className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 hover:bg-zinc-100">
                <Avatar name="Grupo Altamira" size={32} />
                <div className="hidden leading-tight sm:block">
                  <div className="text-sm font-semibold text-ink">Grupo Altamira</div>
                  <div className="text-[11px] text-muted">Cliente</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <nav className="-mb-px flex items-center gap-1 overflow-x-auto">
            {CLIENTE_NAV.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-teal-600 text-teal-700'
                      : 'border-transparent text-ink/60 hover:text-ink',
                  )
                }
              >
                <it.icon className="size-[18px]" />
                {it.label}
                {it.badge && (
                  <span className="rounded-full bg-teal-50 px-1.5 py-0.5 text-[11px] font-semibold text-teal-700 ring-1 ring-inset ring-teal-600/15">
                    {it.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <Outlet />
      </main>
    </div>
  )
}

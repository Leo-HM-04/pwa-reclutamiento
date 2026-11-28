import { useState } from 'react'
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { Search, Bell, PanelLeftClose, PanelLeft, Plus, Menu, X, Home } from 'lucide-react'
import { NAV } from '@/lib/nav'
import { cn } from '@/lib/utils'
import { Avatar, Button } from './ui'

function Brand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link to="/admin" className="flex items-center gap-2.5 px-3 h-16 shrink-0">
      <span className="grid size-9 place-items-center rounded-xl bg-brand text-white font-display text-lg font-bold shadow-sm">
        B
      </span>
      {!collapsed && (
        <div className="leading-tight">
          <div className="font-display text-[15px] font-semibold text-ink">Bausen</div>
          <div className="text-[11px] text-muted">Administrador</div>
        </div>
      )}
    </Link>
  )
}

function SideNav({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 overflow-y-auto scroll-thin px-3 pb-4">
      {NAV.map((grp, gi) => (
        <div key={gi} className={cn(gi > 0 && 'mt-5')}>
          {grp.label && !collapsed && (
            <div className="px-2 pb-1.5 text-[11px] font-medium text-muted/80">{grp.label}</div>
          )}
          {grp.label && collapsed && gi > 0 && <div className="my-3 mx-2 border-t border-line" />}
          <ul className="space-y-0.5">
            {grp.items.map((it) => (
              <li key={it.to}>
                <NavLink
                  to={it.to}
                  end={it.to === '/admin'}
                  onClick={onNavigate}
                  title={collapsed ? it.label : undefined}
                  className={({ isActive }) =>
                    cn(
                      'group relative flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors',
                      collapsed && 'justify-center',
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-ink/70 hover:bg-zinc-100 hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-brand" />
                      )}
                      <it.icon className={cn('size-[18px] shrink-0', isActive ? 'text-brand' : 'text-muted')} />
                      {!collapsed && <span className="truncate">{it.label}</span>}
                      {!collapsed && it.badge && (
                        <span className="ml-auto rounded-full bg-zinc-100 px-1.5 py-0.5 text-[11px] font-semibold text-muted">
                          {it.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function UserCard({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="shrink-0 border-t border-line p-3">
      <div className={cn('flex items-center gap-2.5 rounded-lg p-1.5', !collapsed && 'hover:bg-zinc-100')}>
        <Avatar name="Ana Ruiz" size={collapsed ? 30 : 34} />
        {!collapsed && (
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-semibold text-ink">Ana Ruiz</div>
            <div className="truncate text-[11px] text-muted">Directora de Reclutamiento</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* Sidebar — desktop */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-line bg-surface lg:flex transition-[width] duration-200',
          collapsed ? 'w-[72px]' : 'w-64',
        )}
      >
        <Brand collapsed={collapsed} />
        <SideNav collapsed={collapsed} />
        <UserCard collapsed={collapsed} />
      </aside>

      {/* Sidebar — mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/30" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col border-r border-line bg-surface">
            <div className="flex items-center justify-between pr-2">
              <Brand collapsed={false} />
              <button className="rounded-lg p-2 text-muted hover:bg-zinc-100" onClick={() => setMobileOpen(false)}>
                <X className="size-5" />
              </button>
            </div>
            <SideNav collapsed={false} onNavigate={() => setMobileOpen(false)} />
            <UserCard collapsed={false} />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className={cn('transition-[padding] duration-200', collapsed ? 'lg:pl-[72px]' : 'lg:pl-64')}>
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-bg/85 px-4 backdrop-blur-md sm:px-6">
          <button
            className="rounded-lg p-2 text-muted hover:bg-zinc-100 lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" />
          </button>
          <button
            className="hidden rounded-lg p-2 text-muted hover:bg-zinc-100 lg:block"
            onClick={() => setCollapsed((v) => !v)}
            title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
          >
            {collapsed ? <PanelLeft className="size-[18px]" /> : <PanelLeftClose className="size-[18px]" />}
          </button>

          <label className="relative hidden flex-1 max-w-md items-center sm:flex">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input
              placeholder="Buscar candidatos, perfiles o clientes…"
              className="h-9 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </label>

          <div className="ml-auto flex items-center gap-1.5">
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-muted hover:bg-zinc-100 hover:text-ink sm:inline-flex"
              title="Ir al sitio de presencia"
            >
              <Home className="size-[18px]" />
              <span className="hidden lg:inline">Sitio</span>
            </Link>
            <button className="relative rounded-lg p-2 text-muted hover:bg-zinc-100" title="Notificaciones">
              <Bell className="size-[18px]" />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-brand ring-2 ring-bg" />
            </button>
            <Button variant="primary" icon={Plus} className="ml-1" onClick={() => navigate('/admin/perfiles/nuevo')}>
              <span className="hidden sm:inline">Nueva vacante</span>
            </Button>
          </div>
        </header>

        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, SlidersHorizontal, Eye, MoreHorizontal, RefreshCw, Sparkles } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'
import { api, type Perfil } from '@/lib/api'
import { useApi } from '@/lib/useApi'

const etapaTone: Record<string, 'brand' | 'amber' | 'indigo' | 'teal' | 'neutral'> = {
  busqueda: 'brand',
  pendiente: 'amber',
  preseleccion: 'indigo',
  contratado: 'teal',
  borrador: 'neutral',
}

export default function Perfiles() {
  const { data, loading, refetch } = useApi<Perfil[]>(api.perfiles)
  const [q, setQ] = useState('')

  const lista = useMemo(() => {
    const base = data ?? []
    const t = q.trim().toLowerCase()
    return t ? base.filter((p) => p.puesto.toLowerCase().includes(t) || p.cliente.toLowerCase().includes(t)) : base
  }, [data, q])

  return (
    <>
      <PageHeader
        title="Perfiles de reclutamiento"
        subtitle="Las vacantes abiertas con sus etapas, candidatos y responsables."
        actions={
          <>
            <Button icon={RefreshCw} onClick={() => refetch()}>Actualizar</Button>
            <Link to="/admin/perfiles/nuevo"><Button variant="primary" icon={Plus}>Nuevo perfil</Button></Link>
          </>
        }
      />

      <Card>
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
          <label className="relative flex min-w-[220px] flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por puesto o cliente…"
              className="h-9 w-full rounded-lg border border-line bg-panel pl-9 pr-3 text-sm placeholder:text-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </label>
          <Button icon={SlidersHorizontal}>Filtros</Button>
        </div>

        <div className="overflow-x-auto scroll-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="px-5 py-2.5 font-medium">Puesto</th>
                <th className="px-5 py-2.5 font-medium">Etapa</th>
                <th className="px-5 py-2.5 font-medium">Candidatos</th>
                <th className="px-5 py-2.5 font-medium">Responsable</th>
                <th className="px-5 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {loading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="px-5 py-3" colSpan={5}><span className="block h-6 w-full animate-pulse rounded bg-zinc-100" /></td>
                  </tr>
                ))}
              {!loading &&
                lista.map((p) => (
                  <tr key={p.id} className="border-t border-line transition-colors hover:bg-panel">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2 font-medium text-ink">
                        {p.puesto}
                        {(p as any).origen === 'IA' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                            <Sparkles className="size-2.5" /> IA
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted">{p.cliente}</div>
                    </td>
                    <td className="px-5 py-3"><Badge tone={etapaTone[p.estado] || 'neutral'}>{p.etapa}</Badge></td>
                    <td className="px-5 py-3">
                      <span className="nums font-display font-semibold text-ink">{p.candidatos ?? 0}</span>
                      <span className="text-xs text-muted"> cand.</span>
                    </td>
                    <td className="px-5 py-3">
                      {p.responsable ? (
                        <div className="flex items-center gap-2">
                          <Avatar name={p.responsable} size={24} />
                          <span className="text-sm text-ink">{p.responsable}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted">Sin asignar</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="rounded-md p-1.5 text-muted hover:bg-zinc-100 hover:text-ink" title="Abrir"><Eye className="size-4" /></button>
                        <button className="rounded-md p-1.5 text-muted hover:bg-zinc-100 hover:text-ink" title="Más"><MoreHorizontal className="size-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

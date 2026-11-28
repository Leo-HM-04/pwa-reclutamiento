import { useMemo, useState } from 'react'
import { Search, Users2, RefreshCw } from 'lucide-react'
import { Card, Badge, Avatar, Match, Button } from '@/components/ui'
import { api, type Candidato, type Estado } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { CLIENTE } from './ClienteInicio'

const estadoTone: Record<Estado, 'teal' | 'amber' | 'rose' | 'indigo'> = {
  Preseleccionado: 'indigo',
  'En revisión': 'amber',
  Rechazado: 'rose',
  Contratado: 'teal',
}

export default function ClienteCandidatos() {
  const { data, loading, refetch } = useApi<Candidato[]>(api.candidatos)
  const [q, setQ] = useState('')

  const mios = useMemo(() => {
    const base = (data ?? []).filter((c) => c.cliente === CLIENTE)
    const t = q.trim().toLowerCase()
    const f = t ? base.filter((c) => c.nombre.toLowerCase().includes(t) || c.puesto.toLowerCase().includes(t)) : base
    return f.sort((a, b) => b.match - a.match)
  }, [data, q])

  return (
    <>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[26px] font-semibold tracking-[-0.01em] text-ink">
            Candidatos presentados
          </h1>
          <p className="mt-1 text-sm text-muted">
            Los candidatos que Bausen te ha presentado para tus vacantes, ordenados por afinidad.
          </p>
        </div>
        <Button icon={RefreshCw} onClick={() => refetch()}>
          Actualizar
        </Button>
      </div>

      <Card>
        <div className="flex items-center gap-2 border-b border-line p-3">
          <label className="relative flex min-w-[220px] flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por nombre o puesto…"
              className="h-9 w-full rounded-lg border border-line bg-panel pl-9 pr-3 text-sm placeholder:text-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
          </label>
        </div>

        {loading ? (
          <div className="divide-y divide-line">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-4">
                <span className="size-9 animate-pulse rounded-full bg-zinc-100" />
                <span className="h-4 w-48 animate-pulse rounded bg-zinc-100" />
              </div>
            ))}
          </div>
        ) : mios.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-14 text-center">
            <Users2 className="size-6 text-muted" />
            <p className="text-sm font-medium text-ink">Sin candidatos presentados</p>
            <p className="text-xs text-muted">En cuanto tengamos candidatos para ti, los verás aquí.</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {mios.map((c) => (
              <li key={c.id} className="flex items-center gap-3 p-4 transition-colors hover:bg-panel">
                <Avatar name={c.nombre} size={38} />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium text-ink">{c.nombre}</div>
                  <div className="truncate text-xs text-muted">{c.puesto}</div>
                </div>
                <div className="hidden text-right sm:block">
                  <Match value={c.match} />
                  <div className="text-[11px] text-muted">afinidad</div>
                </div>
                <Badge tone={estadoTone[c.estado]}>{c.estado}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}

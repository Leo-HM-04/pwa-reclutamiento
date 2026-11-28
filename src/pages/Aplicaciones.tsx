import { useMemo, useState } from 'react'
import { Search, Inbox, RefreshCw, SlidersHorizontal } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar, Match } from '@/components/ui'
import { api, type Candidato, type Estado } from '@/lib/api'
import { useApi } from '@/lib/useApi'

const estadoTone: Record<Estado, 'teal' | 'amber' | 'rose' | 'indigo'> = {
  Preseleccionado: 'indigo',
  'En revisión': 'amber',
  Rechazado: 'rose',
  Contratado: 'teal',
}
const fuenteTone: Record<string, 'brand' | 'teal' | 'indigo' | 'neutral'> = {
  LinkedIn: 'indigo',
  OCC: 'brand',
  Indeed: 'teal',
  Referido: 'neutral',
}

export default function Aplicaciones() {
  const { data, loading, refetch } = useApi<Candidato[]>(api.candidatos)
  const [q, setQ] = useState('')

  const lista = useMemo(() => {
    const base = [...(data ?? [])].sort((a, b) => (a.actualizado < b.actualizado ? 1 : -1))
    const t = q.trim().toLowerCase()
    return t ? base.filter((c) => c.nombre.toLowerCase().includes(t) || c.puesto.toLowerCase().includes(t)) : base
  }, [data, q])

  return (
    <>
      <PageHeader
        title="Aplicaciones"
        subtitle="Postulaciones recibidas por vacante, con su origen y estado actual."
        actions={<Button icon={RefreshCw} onClick={() => refetch()}>Actualizar</Button>}
      />

      <Card>
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
          <label className="relative flex min-w-[220px] flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por candidato o vacante…"
              className="h-9 w-full rounded-lg border border-line bg-panel pl-9 pr-3 text-sm placeholder:text-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </label>
          <Button icon={SlidersHorizontal}>Filtros</Button>
        </div>
        {loading ? (
          <div className="divide-y divide-line">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-16 animate-pulse bg-zinc-50" />)}
          </div>
        ) : lista.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-14 text-center">
            <Inbox className="size-6 text-muted" />
            <p className="text-sm font-medium text-ink">Sin aplicaciones</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {lista.map((c) => (
              <li key={c.id} className="flex items-center gap-3 p-4 transition-colors hover:bg-panel">
                <Avatar name={c.nombre} size={38} />
                <div className="min-w-0 flex-[2]">
                  <div className="truncate font-medium text-ink">{c.nombre}</div>
                  <div className="truncate text-xs text-muted">{c.puesto} · {c.cliente}</div>
                </div>
                <div className="hidden flex-1 sm:block"><Badge tone={fuenteTone[c.fuente] || 'neutral'}>{c.fuente}</Badge></div>
                <div className="hidden w-24 text-xs text-muted md:block">{c.actualizado}</div>
                <div className="w-12 text-right"><Match value={c.match} /></div>
                <div className="w-28 text-right"><Badge tone={estadoTone[c.estado]}>{c.estado}</Badge></div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}

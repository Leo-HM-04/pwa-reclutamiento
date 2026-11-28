import { useMemo, useState } from 'react'
import {
  Search,
  SlidersHorizontal,
  Download,
  Users,
  Inbox,
  Loader,
  BadgeCheck,
  RefreshCw,
  Wifi,
  WifiOff,
  Check,
  AlertCircle,
} from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar, Match } from '@/components/ui'
import { api, patchCandidato, type Candidato, type Estado } from '@/lib/api'
import { useApi } from '@/lib/useApi'

const estadoTone: Record<Estado, 'teal' | 'amber' | 'rose' | 'indigo'> = {
  Preseleccionado: 'indigo',
  'En revisión': 'amber',
  Rechazado: 'rose',
  Contratado: 'teal',
}

function SourceChip({ source }: { source: 'api' | 'local' | null }) {
  if (source === 'api')
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 ring-1 ring-inset ring-teal-600/15">
        <Wifi className="size-3.5" /> En vivo · API
      </span>
    )
  if (source === 'local')
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/15">
        <WifiOff className="size-3.5" /> Datos locales (sin API)
      </span>
    )
  return null
}

function StatTile({
  icon: Icon,
  value,
  label,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>
  value: number | string
  label: string
  tone: string
}) {
  return (
    <Card className="flex items-center gap-3 p-4">
      <span className={`grid size-10 place-items-center rounded-xl ${tone}`}>
        <Icon className="size-5" />
      </span>
      <div>
        <div className="nums font-display text-xl font-semibold leading-none text-ink">{value}</div>
        <div className="mt-1 text-[13px] text-muted">{label}</div>
      </div>
    </Card>
  )
}

export default function Candidatos() {
  const { data, source, loading, refetch } = useApi<Candidato[]>(api.candidatos)
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState<number | null>(null)

  const lista = data ?? []
  const stats = useMemo(() => {
    const by = (e: Estado) => lista.filter((c) => c.estado === e).length
    return {
      total: lista.length,
      preseleccionados: by('Preseleccionado'),
      revision: by('En revisión'),
      contratados: by('Contratado'),
    }
  }, [lista])

  const filtrados = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return lista
    return lista.filter(
      (c) =>
        c.nombre.toLowerCase().includes(t) ||
        c.email.toLowerCase().includes(t) ||
        c.puesto.toLowerCase().includes(t),
    )
  }, [lista, q])

  async function preseleccionar(c: Candidato) {
    setBusy(c.id)
    await patchCandidato(c.id, { estado: 'Preseleccionado' })
    await refetch()
    setBusy(null)
  }

  return (
    <>
      <PageHeader
        title="Candidatos"
        subtitle="Todos los candidatos del banco, con su match y su etapa en el proceso."
        actions={
          <>
            <Button icon={RefreshCw} onClick={() => refetch()}>
              Actualizar
            </Button>
            <Button variant="primary" icon={Download}>
              Exportar
            </Button>
          </>
        }
      />

      <div className="mb-4 flex items-center gap-2">
        <SourceChip source={source} />
        <span className="text-xs text-muted">Módulo conectado al servicio REST</span>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon={Users} value={loading ? '—' : stats.total} label="Candidatos" tone="text-brand-600 bg-brand-50" />
        <StatTile icon={Inbox} value={loading ? '—' : stats.preseleccionados} label="Preseleccionados" tone="text-indigo-600 bg-indigo-50" />
        <StatTile icon={Loader} value={loading ? '—' : stats.revision} label="En revisión" tone="text-amber-600 bg-amber-50" />
        <StatTile icon={BadgeCheck} value={loading ? '—' : stats.contratados} label="Contratados" tone="text-teal-600 bg-teal-50" />
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
          <label className="relative flex min-w-[220px] flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por nombre, correo o puesto…"
              className="h-9 w-full rounded-lg border border-line bg-panel pl-9 pr-3 text-sm placeholder:text-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </label>
          <Button icon={SlidersHorizontal}>Filtros</Button>
        </div>

        <div className="overflow-x-auto scroll-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="px-5 py-2.5 font-medium">Candidato</th>
                <th className="px-5 py-2.5 font-medium">Perfil</th>
                <th className="px-5 py-2.5 font-medium">Match</th>
                <th className="px-5 py-2.5 font-medium">Estado</th>
                <th className="px-5 py-2.5 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {loading &&
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 animate-pulse rounded-full bg-zinc-100" />
                        <span className="h-4 w-40 animate-pulse rounded bg-zinc-100" />
                      </div>
                    </td>
                    <td className="px-5 py-3"><span className="block h-4 w-32 animate-pulse rounded bg-zinc-100" /></td>
                    <td className="px-5 py-3"><span className="block h-4 w-10 animate-pulse rounded bg-zinc-100" /></td>
                    <td className="px-5 py-3"><span className="block h-5 w-24 animate-pulse rounded-full bg-zinc-100" /></td>
                    <td className="px-5 py-3" />
                  </tr>
                ))}

              {!loading &&
                filtrados.map((c) => (
                  <tr key={c.id} className="border-t border-line transition-colors hover:bg-panel">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={c.nombre} size={32} />
                        <div>
                          <div className="font-medium text-ink">{c.nombre}</div>
                          <div className="text-xs text-muted">{c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-ink">
                      {c.puesto}
                      <div className="text-xs text-muted">{c.cliente}</div>
                    </td>
                    <td className="px-5 py-3"><Match value={c.match} /></td>
                    <td className="px-5 py-3"><Badge tone={estadoTone[c.estado]}>{c.estado}</Badge></td>
                    <td className="px-5 py-3 text-right">
                      {c.estado === 'En revisión' && (
                        <Button
                          size="sm"
                          variant="ghost"
                          icon={Check}
                          disabled={busy === c.id}
                          onClick={() => preseleccionar(c)}
                        >
                          Preseleccionar
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {!loading && filtrados.length === 0 && (
          <div className="flex flex-col items-center gap-2 px-5 py-14 text-center">
            <AlertCircle className="size-6 text-muted" />
            <p className="text-sm font-medium text-ink">Sin candidatos que coincidan</p>
            <p className="text-xs text-muted">Ajusta la búsqueda o actualiza desde el servicio.</p>
          </div>
        )}
      </Card>
    </>
  )
}

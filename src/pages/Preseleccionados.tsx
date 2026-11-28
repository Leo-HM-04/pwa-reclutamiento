import { useMemo } from 'react'
import { Star, RefreshCw, Mail, ArrowRight } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar, Match } from '@/components/ui'
import { api, type Candidato } from '@/lib/api'
import { useApi } from '@/lib/useApi'

export default function Preseleccionados() {
  const { data, loading, refetch } = useApi<Candidato[]>(api.candidatos)
  const lista = useMemo(
    () => (data ?? []).filter((c) => c.estado === 'Preseleccionado').sort((a, b) => b.match - a.match),
    [data],
  )

  return (
    <>
      <PageHeader
        title="Preseleccionados"
        subtitle="Candidatos marcados como preseleccionados, listos para presentar al cliente."
        actions={<Button icon={RefreshCw} onClick={() => refetch()}>Actualizar</Button>}
      />

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 animate-pulse rounded-2xl border border-line bg-zinc-50" />)}
        </div>
      ) : lista.length === 0 ? (
        <Card className="flex flex-col items-center gap-2 p-12 text-center">
          <Star className="size-7 text-muted" />
          <p className="text-sm font-medium text-ink">Aún no hay preseleccionados</p>
          <p className="text-xs text-muted">Marca candidatos como preseleccionados desde el módulo de Candidatos.</p>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {lista.map((c) => (
            <Card key={c.id} className="flex items-center gap-3 p-4">
              <Avatar name={c.nombre} size={44} />
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium text-ink">{c.nombre}</div>
                <div className="truncate text-xs text-muted">{c.puesto} · {c.cliente}</div>
                <div className="mt-1 flex items-center gap-2">
                  <Match value={c.match} />
                  <Badge tone="indigo">Preseleccionado</Badge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Button size="sm" variant="outline" icon={Mail}>Contactar</Button>
                <Button size="sm" variant="ghost" icon={ArrowRight}>Presentar</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  )
}

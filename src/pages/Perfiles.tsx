import { Plus, Search, SlidersHorizontal, Eye, MoreHorizontal } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'
import { perfiles } from '@/lib/data'

const etapaTone: Record<string, 'brand' | 'amber' | 'indigo' | 'teal' | 'neutral'> = {
  busqueda: 'brand',
  pendiente: 'amber',
  preseleccion: 'indigo',
  contratado: 'teal',
  borrador: 'neutral',
}

export default function Perfiles() {
  return (
    <>
      <PageHeader
        title="Perfiles de reclutamiento"
        subtitle="Las vacantes abiertas con sus etapas, candidatos y responsables."
        actions={
          <Button variant="primary" icon={Plus}>
            Nuevo perfil
          </Button>
        }
      />

      <Card>
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
          <label className="relative flex min-w-[220px] flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input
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
              {perfiles.map((p) => (
                <tr key={p.id} className="border-t border-line transition-colors hover:bg-panel">
                  <td className="px-5 py-3">
                    <div className="font-medium text-ink">{p.puesto}</div>
                    <div className="text-xs text-muted">{p.cliente}</div>
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone={etapaTone[p.estado]}>{p.etapa}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <span className="nums font-display font-semibold text-ink">{p.cands}</span>
                    <span className="text-xs text-muted"> cand.</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Avatar name={p.resp} size={24} />
                      <span className="text-sm text-ink">{p.resp}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-zinc-100 hover:text-ink" title="Abrir">
                        <Eye className="size-4" />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-zinc-100 hover:text-ink" title="Más">
                        <MoreHorizontal className="size-4" />
                      </button>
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

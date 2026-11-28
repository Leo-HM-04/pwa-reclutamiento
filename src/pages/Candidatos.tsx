import { Search, SlidersHorizontal, Download, Users, Inbox, Loader, BadgeCheck } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar, Match } from '@/components/ui'
import { candidatos, estadoTone } from '@/lib/data'

const stats = [
  { label: 'Candidatos totales', value: '111', icon: Users, tone: 'text-brand-600 bg-brand-50' },
  { label: 'Aplicaciones', value: '37', icon: Inbox, tone: 'text-indigo-600 bg-indigo-50' },
  { label: 'En proceso', value: '44', icon: Loader, tone: 'text-amber-600 bg-amber-50' },
  { label: 'Contratados', value: '6', icon: BadgeCheck, tone: 'text-teal-600 bg-teal-50' },
]

export default function Candidatos() {
  return (
    <>
      <PageHeader
        title="Candidatos"
        subtitle="Todos los candidatos del banco, con su match y su etapa en el proceso."
        actions={<Button icon={Download}>Exportar</Button>}
      />

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="flex items-center gap-3 p-4">
            <span className={`grid size-10 place-items-center rounded-xl ${s.tone}`}>
              <s.icon className="size-5" />
            </span>
            <div>
              <div className="font-display text-xl font-semibold leading-none text-ink nums">{s.value}</div>
              <div className="mt-1 text-[13px] text-muted">{s.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
          <label className="relative flex min-w-[220px] flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input
              placeholder="Buscar por nombre o correo…"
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
              </tr>
            </thead>
            <tbody>
              {candidatos.map((c) => (
                <tr key={c.email} className="border-t border-line transition-colors hover:bg-panel">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={c.nombre} size={32} />
                      <div>
                        <div className="font-medium text-ink">{c.nombre}</div>
                        <div className="text-xs text-muted">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink">{c.puesto}</td>
                  <td className="px-5 py-3">
                    <Match value={c.match} />
                  </td>
                  <td className="px-5 py-3">
                    <Badge tone={estadoTone[c.estado]}>{c.estado}</Badge>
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

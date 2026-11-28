import { Link } from 'react-router-dom'
import { Briefcase, CheckSquare, Users2, ArrowRight, Clock3 } from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui'
import { api, type Aprobacion, type Perfil } from '@/lib/api'
import { useApi } from '@/lib/useApi'

export const CLIENTE = 'Grupo Altamira'

export default function ClienteInicio() {
  const aprob = useApi<Aprobacion[]>(api.aprobaciones)
  const perf = useApi<Perfil[]>(api.perfiles)

  const misAprob = (aprob.data ?? []).filter((a) => a.cliente === CLIENTE)
  const pendientes = misAprob.filter((a) => a.estado === 'pendiente')
  const misPerfiles = (perf.data ?? []).filter((p) => p.cliente === CLIENTE)
  const candidatosPresentados = misAprob.reduce((n, a) => n + a.candidatos, 0)

  const kpis = [
    { icon: Briefcase, label: 'Vacantes activas', value: misPerfiles.length, tone: 'text-teal-600 bg-teal-50' },
    { icon: CheckSquare, label: 'Pendientes de tu aprobación', value: pendientes.length, tone: 'text-amber-600 bg-amber-50' },
    { icon: Users2, label: 'Candidatos presentados', value: candidatosPresentados, tone: 'text-indigo-600 bg-indigo-50' },
  ]

  return (
    <>
      <div className="mb-6">
        <h1 className="font-display text-[26px] font-semibold tracking-[-0.01em] text-ink">Hola, {CLIENTE}</h1>
        <p className="mt-1 text-sm text-muted">Este es el avance de tus procesos de reclutamiento con Bausen.</p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {kpis.map((k) => (
          <Card key={k.label} className="flex items-center gap-3 p-4">
            <span className={`grid size-11 place-items-center rounded-xl ${k.tone}`}>
              <k.icon className="size-5" />
            </span>
            <div>
              <div className="nums font-display text-2xl font-semibold leading-none text-ink">{k.value}</div>
              <div className="mt-1 text-[13px] text-muted">{k.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Requieren aprobación */}
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-ink">Requieren tu aprobación</h2>
            <Link to="/cliente/aprobaciones" className="text-[13px] font-medium text-teal-700 hover:underline">
              Ver todo
            </Link>
          </div>
          {pendientes.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No tienes aprobaciones pendientes. 🎉</p>
          ) : (
            <ul className="space-y-2">
              {pendientes.map((a) => (
                <li key={a.id} className="flex items-center gap-3 rounded-xl border border-line p-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-amber-50 text-amber-700">
                    <Clock3 className="size-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-ink">{a.puesto}</div>
                    <div className="text-xs text-muted">
                      {a.candidatos} candidatos · esperando {a.dias} {a.dias === 1 ? 'día' : 'días'}
                    </div>
                  </div>
                  <Link to="/cliente/aprobaciones">
                    <Button size="sm" variant="outline">
                      Revisar
                    </Button>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Tus vacantes */}
        <Card className="p-5">
          <h2 className="mb-3 font-display text-base font-semibold text-ink">Tus vacantes</h2>
          {misPerfiles.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">Aún no hay vacantes registradas.</p>
          ) : (
            <ul className="space-y-1">
              {misPerfiles.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 hover:bg-panel">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-ink">{p.puesto}</div>
                    <div className="text-xs text-muted">{p.candidatos} candidatos · {p.etapa}</div>
                  </div>
                  <Badge tone={p.estado === 'contratado' ? 'teal' : p.estado === 'pendiente' ? 'amber' : 'neutral'}>
                    {p.etapa}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-2xl border border-line bg-gradient-to-br from-teal-50 to-surface p-5">
        <div>
          <div className="font-display text-sm font-semibold text-ink">¿Listo para decidir?</div>
          <div className="text-[13px] text-muted">Revisa a los candidatos presentados y aprueba los que mejor encajen.</div>
        </div>
        <Link to="/cliente/candidatos">
          <Button variant="primary" icon={ArrowRight} className="bg-teal-600 hover:bg-teal-700">
            Ver candidatos
          </Button>
        </Link>
      </div>
    </>
  )
}

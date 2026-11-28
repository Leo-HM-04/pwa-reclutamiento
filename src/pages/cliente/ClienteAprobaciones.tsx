import { useState } from 'react'
import { CheckCircle2, MessageSquare, Clock3, Users2, RefreshCw } from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui'
import { api, patchAprobacion, type Aprobacion } from '@/lib/api'
import { useApi } from '@/lib/useApi'
import { CLIENTE } from './ClienteInicio'

const estadoBadge: Record<Aprobacion['estado'], { tone: 'amber' | 'teal' | 'rose'; label: string }> = {
  pendiente: { tone: 'amber', label: 'Pendiente' },
  aprobado: { tone: 'teal', label: 'Aprobado' },
  cambios: { tone: 'rose', label: 'Cambios pedidos' },
}

export default function ClienteAprobaciones() {
  const { data, loading, refetch } = useApi<Aprobacion[]>(api.aprobaciones)
  const [busy, setBusy] = useState<number | null>(null)

  const mias = (data ?? []).filter((a) => a.cliente === CLIENTE)

  async function decidir(a: Aprobacion, estado: Aprobacion['estado']) {
    setBusy(a.id)
    await patchAprobacion(a.id, { estado })
    await refetch()
    setBusy(null)
  }

  return (
    <>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[26px] font-semibold tracking-[-0.01em] text-ink">Aprobaciones</h1>
          <p className="mt-1 text-sm text-muted">
            Revisa los perfiles que te presentamos y aprueba los candidatos o pide cambios.
          </p>
        </div>
        <Button icon={RefreshCw} onClick={() => refetch()}>
          Actualizar
        </Button>
      </div>

      {loading && (
        <div className="grid gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl border border-line bg-zinc-50" />
          ))}
        </div>
      )}

      {!loading && mias.length === 0 && (
        <Card className="flex flex-col items-center gap-2 p-12 text-center">
          <CheckCircle2 className="size-7 text-teal-600" />
          <p className="text-sm font-medium text-ink">Nada pendiente por ahora</p>
          <p className="text-xs text-muted">Cuando te presentemos candidatos, aparecerán aquí.</p>
        </Card>
      )}

      <div className="grid gap-4">
        {!loading &&
          mias.map((a) => {
            const b = estadoBadge[a.estado]
            const decidido = a.estado !== 'pendiente'
            return (
              <Card key={a.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">{a.puesto}</h3>
                      <Badge tone={b.tone}>{b.label}</Badge>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Users2 className="size-4" /> {a.candidatos} candidatos presentados
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="size-4" /> Enviado el {a.enviado}
                      </span>
                    </div>
                  </div>

                  {!decidido ? (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        icon={MessageSquare}
                        disabled={busy === a.id}
                        onClick={() => decidir(a, 'cambios')}
                      >
                        Pedir cambios
                      </Button>
                      <Button
                        variant="primary"
                        icon={CheckCircle2}
                        className="bg-teal-600 hover:bg-teal-700"
                        disabled={busy === a.id}
                        onClick={() => decidir(a, 'aprobado')}
                      >
                        Aprobar
                      </Button>
                    </div>
                  ) : (
                    <span className="text-[13px] font-medium text-muted">
                      {a.estado === 'aprobado' ? 'Aprobaste este perfil' : 'Solicitaste cambios'}
                    </span>
                  )}
                </div>
              </Card>
            )
          })}
      </div>
    </>
  )
}

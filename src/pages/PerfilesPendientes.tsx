import { Eye, Link2, MessageSquare, ThumbsUp, CalendarClock, HelpCircle } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'
import { pendientes } from '@/lib/data'

export default function PerfilesPendientes() {
  return (
    <>
      <PageHeader
        title="Esperan aprobación del cliente"
        subtitle="Primero los que llevan más tiempo esperando. Aprueba, comparte o pide cambios."
        actions={<Button icon={HelpCircle}>¿Cómo funciona?</Button>}
      />

      <div className="space-y-3">
        {pendientes.map((p) => (
          <Card key={p.id} className="p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-[15px] font-semibold text-ink">{p.puesto}</h3>
                  {p.urgente && <Badge tone="rose">Urgente</Badge>}
                </div>
                <div className="mt-0.5 text-[13px] text-muted">
                  {p.cliente} · {p.salario} · {p.vacantes} vacante{p.vacantes > 1 ? 's' : ''}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {p.responsable ? (
                  <span className="flex items-center gap-1.5 text-[13px] text-muted">
                    <Avatar name={p.responsable} size={20} /> {p.responsable}
                  </span>
                ) : (
                  <span className="text-[13px] text-muted">Sin asignar</span>
                )}
                <Badge tone={p.dias > 10 ? 'rose' : 'amber'}>
                  <CalendarClock className="size-3" /> {p.dias} días
                </Badge>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
              <Button size="sm" icon={Eye}>
                Ver
              </Button>
              <Button size="sm" icon={Link2}>
                Enlace para el cliente
              </Button>
              <Button size="sm" icon={MessageSquare}>
                Pedir cambios
              </Button>
              <Button size="sm" variant="primary" icon={ThumbsUp} className="ml-auto">
                Aprobar
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </>
  )
}

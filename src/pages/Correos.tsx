import { Mail, Plus, FileText, Check, Clock3 } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'

const PLANTILLAS = [
  { nombre: 'Invitación a entrevista', uso: 'Candidatos preseleccionados' },
  { nombre: 'Solicitud de documentos', uso: 'Contratación' },
  { nombre: 'Aplicación de pruebas', uso: 'Evaluación y psicometría' },
  { nombre: 'Agradecimiento (no seleccionado)', uso: 'Cierre de proceso' },
]
const ENVIADOS: { para: string; asunto: string; cuando: string; estado: 'Entregado' | 'Abierto' | 'Pendiente' }[] = [
  { para: 'María Fernanda Mandujano', asunto: 'Invitación a entrevista — Coordinador de RH', cuando: 'Hoy 09:12', estado: 'Abierto' },
  { para: 'Rafael Zacarías Castro', asunto: 'Aplicación de pruebas técnicas', cuando: 'Hoy 08:40', estado: 'Entregado' },
  { para: 'César Gerardo Becerril', asunto: 'Solicitud de documentos', cuando: 'Ayer 17:20', estado: 'Pendiente' },
  { para: 'Adrián Martínez Rea', asunto: 'Agradecemos tu participación', cuando: 'Ayer 15:05', estado: 'Entregado' },
]
const tone = { Entregado: 'teal', Abierto: 'indigo', Pendiente: 'amber' } as const

export default function Correos() {
  return (
    <>
      <PageHeader
        title="Gestión de correos"
        subtitle="Plantillas y seguimiento de los correos enviados a candidatos."
        actions={<Button variant="primary" icon={Plus}>Nuevo correo</Button>}
      />
      <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
        <Card className="h-fit p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold text-ink"><FileText className="size-4 text-brand" /> Plantillas</h2>
          <ul className="space-y-1.5">
            {PLANTILLAS.map((p) => (
              <li key={p.nombre} className="rounded-lg border border-line px-3 py-2 hover:bg-panel">
                <div className="text-[13px] font-medium text-ink">{p.nombre}</div>
                <div className="text-[11px] text-muted">{p.uso}</div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <div className="border-b border-line px-5 py-3 font-display text-sm font-semibold text-ink">Correos recientes</div>
          <ul className="divide-y divide-line">
            {ENVIADOS.map((e, i) => (
              <li key={i} className="flex items-center gap-3 p-4 hover:bg-panel">
                <span className="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand"><Mail className="size-[18px]" /></span>
                <Avatar name={e.para} size={32} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-ink">{e.asunto}</div>
                  <div className="truncate text-xs text-muted">Para {e.para}</div>
                </div>
                <div className="hidden items-center gap-1.5 text-xs text-muted sm:flex"><Clock3 className="size-3.5" /> {e.cuando}</div>
                <Badge tone={tone[e.estado]}>
                  {e.estado === 'Entregado' && <Check className="size-3" />}
                  {e.estado}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  )
}

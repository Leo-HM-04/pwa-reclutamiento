import { Video, MapPin, Plus, Calendar } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'

type Modalidad = 'Videollamada' | 'Presencial'
const ENTREVISTAS: { nombre: string; puesto: string; fecha: string; hora: string; modalidad: Modalidad; entrevistador: string; estado: 'Agendada' | 'Hoy' | 'Realizada' }[] = [
  { nombre: 'María Fernanda Mandujano', puesto: 'Coordinador de RH', fecha: '28 nov', hora: '10:00', modalidad: 'Videollamada', entrevistador: 'Ana Ruiz', estado: 'Hoy' },
  { nombre: 'Rafael Zacarías Castro', puesto: 'Analista de Sistemas', fecha: '28 nov', hora: '13:30', modalidad: 'Presencial', entrevistador: 'Diego Salas', estado: 'Hoy' },
  { nombre: 'Katia Estefanía Torti', puesto: 'Químico de Control de Calidad', fecha: '29 nov', hora: '11:00', modalidad: 'Videollamada', entrevistador: 'Jesús Pedroza', estado: 'Agendada' },
  { nombre: 'Adrián Martínez Rea', puesto: 'Asesor de Ventas', fecha: '26 nov', hora: '16:00', modalidad: 'Presencial', entrevistador: 'Ana Ruiz', estado: 'Realizada' },
]
const tone = { Hoy: 'brand', Agendada: 'indigo', Realizada: 'teal' } as const

export default function Entrevistas() {
  return (
    <>
      <PageHeader
        title="Entrevistas"
        subtitle="Agenda de entrevistas con candidatos."
        actions={<Button variant="primary" icon={Plus}>Agendar entrevista</Button>}
      />
      <div className="space-y-3">
        {ENTREVISTAS.map((e, i) => (
          <Card key={i} className="flex items-center gap-4 p-4">
            <div className="flex w-14 flex-col items-center rounded-lg bg-panel py-2">
              <span className="text-[11px] uppercase text-muted">{e.fecha.split(' ')[1]}</span>
              <span className="nums font-display text-lg font-bold text-ink">{e.fecha.split(' ')[0]}</span>
            </div>
            <Avatar name={e.nombre} size={40} />
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium text-ink">{e.nombre}</div>
              <div className="truncate text-xs text-muted">{e.puesto}</div>
            </div>
            <div className="hidden text-[13px] text-ink/80 sm:flex sm:items-center sm:gap-1.5">
              {e.modalidad === 'Videollamada' ? <Video className="size-4 text-muted" /> : <MapPin className="size-4 text-muted" />}
              {e.modalidad}
            </div>
            <div className="hidden w-28 items-center gap-1.5 text-[13px] text-muted md:flex"><Calendar className="size-4" /> {e.hora}</div>
            <div className="hidden w-28 text-[13px] text-muted lg:block">{e.entrevistador}</div>
            <Badge tone={tone[e.estado]}>{e.estado}</Badge>
          </Card>
        ))}
      </div>
    </>
  )
}

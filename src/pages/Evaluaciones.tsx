import { ClipboardCheck, Plus, FileSpreadsheet } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'

type EstadoEval = 'Completada' | 'En curso' | 'Pendiente'
const tone: Record<EstadoEval, 'teal' | 'amber' | 'neutral'> = { Completada: 'teal', 'En curso': 'amber', Pendiente: 'neutral' }

const EVALS: { nombre: string; prueba: string; tipo: string; estado: EstadoEval; puntaje: number | null }[] = [
  { nombre: 'María Fernanda Mandujano', prueba: 'Excel intermedio', tipo: 'Técnica', estado: 'Completada', puntaje: 88 },
  { nombre: 'Rafael Zacarías Castro', prueba: 'Lógica y razonamiento', tipo: 'Aptitud', estado: 'Completada', puntaje: 76 },
  { nombre: 'Ariel Alejandro Esquivel', prueba: 'SQL y bases de datos', tipo: 'Técnica', estado: 'En curso', puntaje: null },
  { nombre: 'César Gerardo Becerril', prueba: 'Contabilidad básica', tipo: 'Técnica', estado: 'Pendiente', puntaje: null },
  { nombre: 'Lizbeth Valdés Mendoza', prueba: 'Control de calidad', tipo: 'Técnica', estado: 'Completada', puntaje: 92 },
]

export default function Evaluaciones() {
  const stats = [
    { label: 'Completadas', value: EVALS.filter((e) => e.estado === 'Completada').length, tone: 'text-teal-600 bg-teal-50' },
    { label: 'En curso', value: EVALS.filter((e) => e.estado === 'En curso').length, tone: 'text-amber-600 bg-amber-50' },
    { label: 'Pendientes', value: EVALS.filter((e) => e.estado === 'Pendiente').length, tone: 'text-zinc-600 bg-zinc-100' },
  ]
  return (
    <>
      <PageHeader
        title="Evaluaciones"
        subtitle="Pruebas técnicas y de aptitud aplicadas a los candidatos."
        actions={<Button variant="primary" icon={Plus}>Nueva evaluación</Button>}
      />
      <div className="mb-5 grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="flex items-center gap-3 p-4">
            <span className={`grid size-10 place-items-center rounded-xl ${s.tone}`}><ClipboardCheck className="size-5" /></span>
            <div><div className="nums font-display text-xl font-semibold text-ink">{s.value}</div><div className="text-[13px] text-muted">{s.label}</div></div>
          </Card>
        ))}
      </div>
      <Card>
        <div className="overflow-x-auto scroll-thin">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-muted">
              <th className="px-5 py-2.5 font-medium">Candidato</th>
              <th className="px-5 py-2.5 font-medium">Prueba</th>
              <th className="px-5 py-2.5 font-medium">Tipo</th>
              <th className="px-5 py-2.5 font-medium">Puntaje</th>
              <th className="px-5 py-2.5 font-medium">Estado</th>
            </tr></thead>
            <tbody>
              {EVALS.map((e, i) => (
                <tr key={i} className="border-t border-line transition-colors hover:bg-panel">
                  <td className="px-5 py-3"><div className="flex items-center gap-2.5"><Avatar name={e.nombre} size={30} /><span className="font-medium text-ink">{e.nombre}</span></div></td>
                  <td className="px-5 py-3"><span className="inline-flex items-center gap-1.5 text-ink"><FileSpreadsheet className="size-4 text-muted" />{e.prueba}</span></td>
                  <td className="px-5 py-3 text-muted">{e.tipo}</td>
                  <td className="px-5 py-3">{e.puntaje != null ? <span className="nums font-display font-semibold text-ink">{e.puntaje}</span> : <span className="text-muted">—</span>}</td>
                  <td className="px-5 py-3"><Badge tone={tone[e.estado]}>{e.estado}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

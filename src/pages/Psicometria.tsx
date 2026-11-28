import { Brain, Plus, Send } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'

const PRUEBAS = [
  { nombre: 'María Fernanda Mandujano', test: 'Raven (CI)', resultado: 'Superior', pct: 85, estado: 'Completada' as const },
  { nombre: 'Rafael Zacarías Castro', test: 'Personalidad 16PF', resultado: 'Estable / analítico', pct: 72, estado: 'Completada' as const },
  { nombre: 'Ariel Alejandro Esquivel', test: 'Terman-Merrill', resultado: 'En proceso', pct: null, estado: 'En curso' as const },
  { nombre: 'Katia Estefanía Torti', test: 'Cleaver (DISC)', resultado: 'Dominante / influyente', pct: 68, estado: 'Completada' as const },
]
const catalogo = ['Raven (CI)', 'Terman-Merrill', '16PF Personalidad', 'Cleaver (DISC)', 'Zavic (valores)']

export default function Psicometria() {
  return (
    <>
      <PageHeader
        title="Psicometría"
        subtitle="Aplicación de pruebas psicométricas y resultados por candidato."
        actions={<Button variant="primary" icon={Plus}>Asignar prueba</Button>}
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <div className="space-y-3">
          {PRUEBAS.map((p, i) => (
            <Card key={i} className="flex items-center gap-4 p-4">
              <Avatar name={p.nombre} size={44} />
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium text-ink">{p.nombre}</div>
                <div className="text-xs text-muted">{p.test}</div>
                <div className="mt-1 text-[13px] text-ink/80">{p.resultado}</div>
              </div>
              {p.pct != null && (
                <div className="text-right">
                  <div className="nums font-display text-lg font-semibold text-indigo-600">{p.pct}</div>
                  <div className="text-[10px] text-muted">percentil</div>
                </div>
              )}
              <Badge tone={p.estado === 'Completada' ? 'teal' : 'amber'}>{p.estado}</Badge>
            </Card>
          ))}
        </div>

        <Card className="h-fit p-5">
          <h2 className="mb-1 flex items-center gap-2 font-display text-sm font-semibold text-ink"><Brain className="size-4 text-indigo-500" /> Catálogo de pruebas</h2>
          <p className="mb-3 text-xs text-muted">Envía un enlace al candidato para que la resuelva en línea.</p>
          <ul className="space-y-1.5">
            {catalogo.map((c) => (
              <li key={c} className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-[13px]">
                <span className="text-ink">{c}</span>
                <button className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"><Send className="size-3.5" /> Enviar</button>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  )
}

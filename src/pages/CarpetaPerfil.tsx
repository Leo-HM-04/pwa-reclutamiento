import { Pencil, Download, Upload, ChevronRight, FileText } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar, Match } from '@/components/ui'
import { candidatosProceso, movimientos, estadoTone } from '@/lib/data'

const resumen = [
  { label: 'En revisión', value: 3, tone: 'text-amber-600' },
  { label: 'Preseleccionados', value: 6, tone: 'text-indigo-600' },
  { label: 'Rechazados', value: 3, tone: 'text-rose-500' },
]

export default function CarpetaPerfil() {
  return (
    <>
      <PageHeader
        title="Carpeta de perfil"
        subtitle="El entregable del perfil: resumen, candidatos, documentos y movimientos."
        actions={
          <>
            <Button icon={Pencil}>Editar</Button>
            <Button variant="primary" icon={Download}>
              Descargar reporte
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Columna principal */}
        <div className="space-y-5 lg:col-span-2">
          <Card className="p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-semibold text-ink">Químico de Control de Calidad</h2>
              <Badge tone="brand">Aplicación de pruebas</Badge>
            </div>
            <p className="mt-1 text-[13px] text-muted">
              Farmacéutica Nova · Toluca, Estado de México · $26k–$30k MXN
            </p>

            <div className="mt-4 grid grid-cols-3 divide-x divide-line rounded-xl border border-line">
              {resumen.map((r) => (
                <div key={r.label} className="px-4 py-3">
                  <div className={`font-display text-2xl font-semibold leading-none nums ${r.tone}`}>{r.value}</div>
                  <div className="mt-1 text-xs text-muted">{r.label}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <h3 className="font-display text-sm font-semibold text-ink">
                Candidatos del proceso · <span className="nums">12</span>
              </h3>
              <a href="#" className="text-[13px] font-medium text-brand hover:underline">
                Gestionar etapas
              </a>
            </div>
            <ul>
              {candidatosProceso.map((c, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 border-t border-line px-5 py-2.5 first:border-t-0 transition-colors hover:bg-panel"
                >
                  <div className="w-10 shrink-0">
                    <Match value={c.match} />
                  </div>
                  <Avatar name={c.nombre} size={26} />
                  <span className="min-w-0 flex-1 truncate text-sm text-ink">{c.nombre}</span>
                  <Badge tone={estadoTone[c.estado]}>{c.estado}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Columna lateral */}
        <div className="space-y-5">
          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-ink">
                Documentos · <span className="nums">0</span>
              </h3>
              <Button size="sm" icon={Upload}>
                Subir
              </Button>
            </div>
            <div className="grid place-items-center rounded-xl border border-dashed border-line py-8 text-center">
              <FileText className="mb-2 size-6 text-zinc-300" />
              <p className="text-[13px] text-muted">Aún no hay documentos.</p>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="mb-4 font-display text-sm font-semibold text-ink">Movimientos</h3>
            <ol className="relative space-y-4 before:absolute before:left-[11px] before:top-1 before:h-[calc(100%-1rem)] before:w-px before:bg-line">
              {movimientos.map((m, i) => (
                <li key={i} className="relative flex gap-3">
                  <span className="z-10 mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-line bg-surface">
                    <span className="size-2 rounded-full bg-brand" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] leading-snug text-ink">
                      <span className="text-muted">{m.from}</span>
                      <ChevronRight className="mx-1 inline size-3 text-zinc-300" />
                      <span className="font-medium">{m.to}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-muted">
                      {m.user} · {m.when}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  )
}

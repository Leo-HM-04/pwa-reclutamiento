import { UploadCloud, HelpCircle, History, Sparkles, FileText } from 'lucide-react'
import { Card, PageHeader, Button } from '@/components/ui'

export default function CargaCVs() {
  return (
    <>
      <PageHeader
        title="Carga masiva de CVs"
        subtitle="Sube varios CVs a la vez; la IA los lee, crea o actualiza a cada candidato y calcula su match con el perfil."
        actions={
          <>
            <Button icon={HelpCircle}>¿Cómo funciona?</Button>
            <Button icon={History}>Historial de cargas</Button>
          </>
        }
      />

      <div className="mx-auto max-w-3xl space-y-4">
        <Card className="p-5">
          <label className="mb-1.5 block text-sm font-medium text-ink">Perfil destino</label>
          <select className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/30">
            <option>Sin perfil (banco general)</option>
            <option>Químico de Control de Calidad · Farmacéutica Nova</option>
            <option>Asesor de Ventas · Inmobiliaria Cedro</option>
          </select>
          <p className="mt-1.5 text-xs text-muted">
            Opcional. Sin perfil, los candidatos quedan en el banco general sin match.
          </p>
        </Card>

        <Card className="p-5">
          <div className="grid place-items-center rounded-xl border-2 border-dashed border-line bg-panel/60 px-6 py-12 text-center transition-colors hover:border-brand-300 hover:bg-brand-50/40">
            <span className="mb-3 grid size-12 place-items-center rounded-full bg-surface text-brand shadow-card">
              <UploadCloud className="size-6" />
            </span>
            <div className="font-display text-base font-semibold text-ink">Arrastra aquí los CVs</div>
            <div className="mt-1 text-[13px] text-muted">PDF, Word o texto · hasta 50 archivos de 10 MB</div>
            <Button variant="outline" icon={FileText} className="mt-4">
              Elegir archivos
            </Button>
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <p className="text-[13px] text-muted">Agrega al menos un CV para empezar.</p>
          <Button variant="primary" icon={Sparkles}>
            Subir y analizar
          </Button>
        </div>
      </div>
    </>
  )
}

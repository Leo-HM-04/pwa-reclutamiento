import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Save, Sparkles, CheckCircle2, Loader2, AlertCircle } from 'lucide-react'
import { Card, PageHeader, Button } from '@/components/ui'
import { postPerfil } from '@/lib/api'

const inputCls =
  'h-9 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/30'

function Field({ label, children, req }: { label: string; children: React.ReactNode; req?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}{req && ' *'}</span>
      {children}
    </label>
  )
}

export default function CrearPerfil() {
  const [f, setF] = useState({ puesto: '', cliente: '', vacantes: '1', salario: '', responsable: '', etapa: 'Borrador' })
  const [saving, setSaving] = useState(false)
  const [ok, setOk] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF((s) => ({ ...s, [k]: e.target.value }))

  async function guardar() {
    if (!f.puesto.trim() || !f.cliente.trim()) {
      setError('El puesto y el cliente son obligatorios.')
      return
    }
    setSaving(true)
    setError(null)
    const r = await postPerfil({
      puesto: f.puesto,
      cliente: f.cliente,
      vacantes: Number(f.vacantes) || 1,
      salario: f.salario,
      responsable: f.responsable,
      etapa: f.etapa,
      estado: f.etapa === 'Borrador' ? 'borrador' : 'pendiente',
      candidatos: 0,
    })
    setSaving(false)
    if (r) setOk(true)
    else setError('No se pudo guardar. ¿Está corriendo el servicio (npm run api)?')
  }

  if (ok) {
    return (
      <>
        <PageHeader title="Crear perfil" />
        <Card className="mx-auto flex max-w-md flex-col items-center gap-3 p-10 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-teal-50 text-teal-600"><CheckCircle2 className="size-7" /></span>
          <h2 className="font-display text-lg font-semibold text-ink">Perfil creado</h2>
          <p className="text-sm text-muted">“{f.puesto}” para {f.cliente} se guardó en el servicio.</p>
          <div className="mt-2 flex gap-2">
            <Link to="/admin/perfiles"><Button variant="primary">Ver perfiles</Button></Link>
            <Button variant="outline" onClick={() => { setOk(false); setF({ puesto: '', cliente: '', vacantes: '1', salario: '', responsable: '', etapa: 'Borrador' }) }}>Crear otro</Button>
          </div>
        </Card>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Crear perfil"
        subtitle="Registra una nueva vacante. ¿Prefieres que la IA lo redacte por ti?"
        actions={<Link to="/admin/perfiles/ia"><Button icon={Sparkles}>Generar con IA</Button></Link>}
      />

      <Card className="max-w-2xl p-5">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <Field label="Puesto" req><input className={inputCls} placeholder="Ej. Coordinador de RH" value={f.puesto} onChange={set('puesto')} /></Field>
          <Field label="Cliente" req><input className={inputCls} placeholder="Ej. Grupo Altamira" value={f.cliente} onChange={set('cliente')} /></Field>
          <Field label="Vacantes"><input type="number" min="1" className={inputCls} value={f.vacantes} onChange={set('vacantes')} /></Field>
          <Field label="Rango salarial"><input className={inputCls} placeholder="Ej. $30k–$36k MXN" value={f.salario} onChange={set('salario')} /></Field>
          <Field label="Responsable"><input className={inputCls} placeholder="Ej. Ana Ruiz" value={f.responsable} onChange={set('responsable')} /></Field>
          <Field label="Etapa inicial">
            <select className={inputCls} value={f.etapa} onChange={set('etapa')}>
              <option>Borrador</option>
              <option>Pendiente de cliente</option>
              <option>En búsqueda</option>
            </select>
          </Field>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-rose-50 p-2.5 text-[13px] text-rose-700">
            <AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2 border-t border-line pt-4">
          <Button variant="primary" icon={saving ? undefined : Save} onClick={guardar} disabled={saving}>
            {saving ? <><Loader2 className="size-4 animate-spin" /> Guardando…</> : 'Guardar perfil'}
          </Button>
        </div>
      </Card>
    </>
  )
}

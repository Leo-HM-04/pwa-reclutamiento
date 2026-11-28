import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Wand2, Loader2, AlertCircle, Copy, Check, RefreshCw, FolderPlus, ArrowRight } from 'lucide-react'
import { Card, PageHeader, Button, Badge } from '@/components/ui'
import { generarPerfil, type PerfilIA } from '@/lib/ai'
import { postPerfil } from '@/lib/api'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      {children}
    </label>
  )
}

const inputCls =
  'h-9 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/30'

function Lista({ title, items, tone }: { title: string; items?: string[]; tone?: 'badge' }) {
  if (!items?.length) return null
  return (
    <div>
      <h3 className="mb-2 font-display text-sm font-semibold text-ink">{title}</h3>
      {tone === 'badge' ? (
        <div className="flex flex-wrap gap-1.5">
          {items.map((t, i) => (
            <Badge key={i} tone="brand">
              {t}
            </Badge>
          ))}
        </div>
      ) : (
        <ul className="space-y-1.5">
          {items.map((t, i) => (
            <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-ink/80">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function GenerarPerfilIA() {
  const [form, setForm] = useState({ puesto: '', empresa: '', modalidad: 'Presencial', seniority: 'Semi-senior', notas: '' })
  const [loading, setLoading] = useState(false)
  const [perfil, setPerfil] = useState<PerfilIA | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [creando, setCreando] = useState(false)
  const [creada, setCreada] = useState(false)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function generar() {
    if (!form.puesto.trim()) {
      setError('Escribe al menos el puesto.')
      return
    }
    setLoading(true)
    setError(null)
    setAviso(null)
    setPerfil(null)
    setCreada(false)
    try {
      const r = await generarPerfil(form)
      if (r.perfil) setPerfil(r.perfil)
      else setAviso(r.aviso || 'La IA no devolvió un perfil estructurado.')
    } catch (e: any) {
      setError(
        e?.message?.includes('fetch') || e?.message?.includes('Failed')
          ? 'No se pudo contactar el servicio de IA. ¿Está corriendo el proxy? (npm run ai)'
          : e?.message || 'Error al generar el perfil.',
      )
    } finally {
      setLoading(false)
    }
  }

  function copiar() {
    if (!perfil) return
    const txt = [
      perfil.resumen,
      '\nResponsabilidades:\n- ' + perfil.responsabilidades.join('\n- '),
      '\nRequisitos:\n- ' + perfil.requisitos.join('\n- '),
      '\nHabilidades técnicas: ' + perfil.habilidades_tecnicas.join(', '),
      'Habilidades blandas: ' + perfil.habilidades_blandas.join(', '),
      '\nBeneficios:\n- ' + perfil.beneficios.join('\n- '),
      '\nRango salarial: ' + perfil.rango_salarial,
    ].join('\n')
    navigator.clipboard?.writeText(txt)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  async function crearVacante() {
    if (!perfil) return
    setCreando(true)
    setError(null)
    const nuevo = await postPerfil({
      puesto: form.puesto,
      cliente: form.empresa || 'Sin asignar',
      etapa: 'Borrador',
      estado: 'borrador',
      candidatos: 0,
      vacantes: 1,
      salario: perfil.rango_salarial,
      responsable: '',
      // Contenido generado por la IA (lo conserva el servicio):
      modalidad: form.modalidad,
      seniority: form.seniority,
      resumen: perfil.resumen,
      responsabilidades: perfil.responsabilidades,
      requisitos: perfil.requisitos,
      habilidades_tecnicas: perfil.habilidades_tecnicas,
      habilidades_blandas: perfil.habilidades_blandas,
      beneficios: perfil.beneficios,
      origen: 'IA',
    } as any)
    setCreando(false)
    if (nuevo) setCreada(true)
    else setError('No se pudo crear la vacante. ¿Está corriendo el servicio? (npm run api)')
  }

  return (
    <>
      <PageHeader
        title="Generar perfil con IA"
        subtitle="Describe la vacante y la IA Local Bausen redacta un perfil completo listo para publicar."
        actions={
          <Badge tone="brand">
            <Sparkles className="size-3.5" /> IA Local Bausen
          </Badge>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
        {/* Formulario */}
        <Card className="h-fit p-5">
          <div className="space-y-3.5">
            <Field label="Puesto *">
              <input className={inputCls} placeholder="Ej. Analista de Sistemas" value={form.puesto} onChange={set('puesto')} />
            </Field>
            <Field label="Empresa / cliente">
              <input className={inputCls} placeholder="Ej. TecnoSur" value={form.empresa} onChange={set('empresa')} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Modalidad">
                <select className={inputCls} value={form.modalidad} onChange={set('modalidad')}>
                  <option>Presencial</option>
                  <option>Híbrido</option>
                  <option>Remoto</option>
                </select>
              </Field>
              <Field label="Nivel">
                <select className={inputCls} value={form.seniority} onChange={set('seniority')}>
                  <option>Junior</option>
                  <option>Semi-senior</option>
                  <option>Senior</option>
                  <option>Líder</option>
                </select>
              </Field>
            </div>
            <Field label="Notas (opcional)">
              <textarea
                className={inputCls + ' h-20 resize-none py-2'}
                placeholder="Tecnologías, requisitos clave, idioma…"
                value={form.notas}
                onChange={set('notas')}
              />
            </Field>
            <Button variant="primary" icon={loading ? undefined : Wand2} className="w-full" onClick={generar} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Generando…
                </>
              ) : (
                'Generar perfil'
              )}
            </Button>
            {error && (
              <div className="flex items-start gap-2 rounded-lg bg-rose-50 p-2.5 text-[13px] text-rose-700">
                <AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
              </div>
            )}
          </div>
        </Card>

        {/* Resultado */}
        <Card className="min-h-[320px] p-5">
          {!perfil && !loading && !aviso && (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
              <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand">
                <Sparkles className="size-6" />
              </span>
              <p className="text-sm font-medium text-ink">El perfil generado aparecerá aquí</p>
              <p className="mt-1 max-w-xs text-xs text-muted">
                Completa el puesto y pulsa “Generar perfil”. La IA redacta resumen, responsabilidades, requisitos y más.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
              <Loader2 className="mb-3 size-8 animate-spin text-brand" />
              <p className="text-sm font-medium text-ink">Redactando el perfil…</p>
              <p className="mt-1 text-xs text-muted">La IA Local Bausen está trabajando.</p>
            </div>
          )}

          {aviso && !loading && (
            <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-[13px] text-amber-700">
              <AlertCircle className="mt-0.5 size-4 shrink-0" /> {aviso}
            </div>
          )}

          {perfil && !loading && (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-display text-lg font-semibold text-ink">{form.puesto}</div>
                  {form.empresa && <div className="text-[13px] text-muted">{form.empresa}</div>}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" icon={copied ? Check : Copy} onClick={copiar}>
                    {copied ? 'Copiado' : 'Copiar'}
                  </Button>
                  <Button size="sm" variant="ghost" icon={RefreshCw} onClick={generar}>
                    Regenerar
                  </Button>
                </div>
              </div>

              {creada ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50 p-3">
                  <div className="flex items-center gap-2 text-[13px] font-medium text-teal-800">
                    <Check className="size-4" /> Vacante creada para “{form.empresa || 'Sin asignar'}”.
                  </div>
                  <Link to="/admin/perfiles">
                    <Button size="sm" variant="outline" icon={ArrowRight}>
                      Ver en Perfiles
                    </Button>
                  </Link>
                </div>
              ) : (
                <Button
                  variant="primary"
                  icon={creando ? undefined : FolderPlus}
                  className="w-full"
                  onClick={crearVacante}
                  disabled={creando}
                >
                  {creando ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Creando vacante…
                    </>
                  ) : (
                    'Crear vacante con este perfil'
                  )}
                </Button>
              )}

              <p className="rounded-lg bg-panel p-3 text-[13.5px] leading-relaxed text-ink/80">{perfil.resumen}</p>

              <div className="grid gap-5 sm:grid-cols-2">
                <Lista title="Responsabilidades" items={perfil.responsabilidades} />
                <Lista title="Requisitos" items={perfil.requisitos} />
              </div>
              <Lista title="Habilidades técnicas" items={perfil.habilidades_tecnicas} tone="badge" />
              <Lista title="Habilidades blandas" items={perfil.habilidades_blandas} tone="badge" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Lista title="Beneficios" items={perfil.beneficios} />
                <div>
                  <h3 className="mb-2 font-display text-sm font-semibold text-ink">Rango salarial</h3>
                  <div className="rounded-lg border border-line bg-surface px-3 py-2 font-display text-base font-semibold text-teal-700">
                    {perfil.rango_salarial}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </>
  )
}

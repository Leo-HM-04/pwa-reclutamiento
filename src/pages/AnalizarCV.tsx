import { useState } from 'react'
import {
  ScanSearch,
  Loader2,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  FileText,
} from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'
import { analizarCV, type AnalisisCV } from '@/lib/ai'

const CV_EJEMPLO = `Laura Gómez Ríos
laura.gomez@mail.com · 722-555-1234 · Toluca, Estado de México

Ingeniera en Sistemas Computacionales con 5 años de experiencia en desarrollo de software.

EXPERIENCIA
- Desarrolladora Full Stack — TecnoSur (2021–2025)
  React, Node.js, Python, PostgreSQL, Docker. Lideró 2 proyectos de cara al cliente.
- Analista de Sistemas Jr — SoftMX (2019–2021)
  Soporte y mantenimiento de aplicaciones internas.

EDUCACIÓN
Ing. en Sistemas Computacionales — TecNM (2019)

HABILIDADES: React, Node, Python, SQL, Git, Scrum. Inglés avanzado.`

const inputCls =
  'h-9 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/30'

function matchColor(v: number) {
  return v >= 85 ? 'text-teal-700' : v >= 70 ? 'text-amber-700' : 'text-rose-700'
}
function matchRing(v: number) {
  return v >= 85 ? '#0F766E' : v >= 70 ? '#B45309' : '#BE123C'
}

function Gauge({ value }: { value: number }) {
  const r = 34
  const c = 2 * Math.PI * r
  const off = c - (Math.min(100, Math.max(0, value)) / 100) * c
  return (
    <div className="relative grid size-24 place-items-center">
      <svg className="size-24 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#E5E7EB" strokeWidth="7" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={matchRing(value)}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={off}
        />
      </svg>
      <div className="absolute text-center">
        <div className={`nums font-display text-xl font-bold ${matchColor(value)}`}>{value}%</div>
        <div className="text-[10px] text-muted">match</div>
      </div>
    </div>
  )
}

export default function AnalizarCV() {
  const [cv, setCv] = useState('')
  const [puesto, setPuesto] = useState('')
  const [loading, setLoading] = useState(false)
  const [res, setRes] = useState<AnalisisCV | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)

  async function analizar() {
    if (cv.trim().length < 20) {
      setError('Pega el texto del CV (al menos 20 caracteres).')
      return
    }
    setLoading(true)
    setError(null)
    setAviso(null)
    setRes(null)
    try {
      const r = await analizarCV({ cv, puesto })
      if (r.analisis) setRes(r.analisis)
      else setAviso(r.aviso || 'La IA no devolvió un análisis estructurado.')
    } catch (e: any) {
      setError(
        e?.message?.includes('fetch') || e?.message?.includes('Failed')
          ? 'No se pudo contactar el servicio de IA. ¿Está corriendo el proxy? (npm run ai)'
          : e?.message || 'Error al analizar el CV.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Analizar CV con IA"
        subtitle="Pega un CV y la IA Local Bausen extrae los datos y calcula la afinidad con la vacante."
        actions={
          <Badge tone="brand">
            <ScanSearch className="size-3.5" /> IA Local Bausen
          </Badge>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[420px_1fr]">
        {/* Entrada */}
        <Card className="h-fit p-5">
          <div className="space-y-3.5">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-ink">Vacante objetivo (opcional)</span>
              <input className={inputCls} placeholder="Ej. Analista de Sistemas" value={puesto} onChange={(e) => setPuesto(e.target.value)} />
            </label>
            <label className="block">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[13px] font-medium text-ink">Texto del CV</span>
                <button className="text-xs font-medium text-brand hover:underline" onClick={() => setCv(CV_EJEMPLO)}>
                  Usar ejemplo
                </button>
              </div>
              <textarea
                className={inputCls + ' h-56 resize-none py-2 font-mono text-[12.5px] leading-relaxed'}
                placeholder="Pega aquí el contenido del CV…"
                value={cv}
                onChange={(e) => setCv(e.target.value)}
              />
            </label>
            <Button variant="primary" icon={loading ? undefined : ScanSearch} className="w-full" onClick={analizar} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Analizando…
                </>
              ) : (
                'Analizar CV'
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
        <Card className="min-h-[360px] p-5">
          {!res && !loading && !aviso && (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand">
                <FileText className="size-6" />
              </span>
              <p className="text-sm font-medium text-ink">El análisis aparecerá aquí</p>
              <p className="mt-1 max-w-xs text-xs text-muted">
                Pega un CV (o usa el ejemplo) y pulsa “Analizar CV”. La IA extrae datos, habilidades y afinidad.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <Loader2 className="mb-3 size-8 animate-spin text-brand" />
              <p className="text-sm font-medium text-ink">Leyendo el CV…</p>
              <p className="mt-1 text-xs text-muted">La IA Local Bausen está extrayendo la información.</p>
            </div>
          )}

          {aviso && !loading && (
            <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-[13px] text-amber-700">
              <AlertCircle className="mt-0.5 size-4 shrink-0" /> {aviso}
            </div>
          )}

          {res && !loading && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <Avatar name={res.datos?.nombre || 'CV'} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="font-display text-lg font-semibold text-ink">{res.datos?.nombre || 'Candidato'}</div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-muted">
                    {res.datos?.email && (
                      <span className="inline-flex items-center gap-1.5"><Mail className="size-3.5" /> {res.datos.email}</span>
                    )}
                    {res.datos?.telefono && (
                      <span className="inline-flex items-center gap-1.5"><Phone className="size-3.5" /> {res.datos.telefono}</span>
                    )}
                    {res.datos?.ubicacion && (
                      <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" /> {res.datos.ubicacion}</span>
                    )}
                    {!!res.datos?.anios_experiencia && (
                      <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5" /> {res.datos.anios_experiencia} años exp.</span>
                    )}
                  </div>
                </div>
                {res.match && <Gauge value={res.match.puntaje} />}
              </div>

              {res.resumen && (
                <p className="rounded-lg bg-panel p-3 text-[13.5px] leading-relaxed text-ink/80">{res.resumen}</p>
              )}

              {!!res.habilidades?.length && (
                <div>
                  <h3 className="mb-2 font-display text-sm font-semibold text-ink">Habilidades</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {res.habilidades.map((h, i) => (
                      <Badge key={i} tone="neutral">{h}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {!!res.experiencia?.length && (
                <div>
                  <h3 className="mb-2 font-display text-sm font-semibold text-ink">Experiencia</h3>
                  <ul className="space-y-1.5">
                    {res.experiencia.map((e, i) => (
                      <li key={i} className="flex items-baseline justify-between gap-3 text-[13px]">
                        <span className="text-ink"><strong className="font-medium">{e.puesto}</strong> · {e.empresa}</span>
                        <span className="shrink-0 text-xs text-muted">{e.periodo}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {res.match && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {!!res.match.fortalezas?.length && (
                    <div>
                      <h3 className="mb-2 flex items-center gap-1.5 font-display text-sm font-semibold text-teal-700">
                        <CheckCircle2 className="size-4" /> Fortalezas
                      </h3>
                      <ul className="space-y-1.5">
                        {res.match.fortalezas.map((t, i) => (
                          <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-ink/80">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-teal-500" /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!res.match.brechas?.length && (
                    <div>
                      <h3 className="mb-2 flex items-center gap-1.5 font-display text-sm font-semibold text-amber-700">
                        <AlertTriangle className="size-4" /> Brechas
                      </h3>
                      <ul className="space-y-1.5">
                        {res.match.brechas.map((t, i) => (
                          <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-ink/80">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-400" /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </Card>
      </div>
    </>
  )
}

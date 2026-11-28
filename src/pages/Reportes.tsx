import { useMemo } from 'react'
import {
  ResponsiveContainer, BarChart, Bar, ComposedChart, Area, Line,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts'
import { Download } from 'lucide-react'
import { Card, PageHeader, Button } from '@/components/ui'
import { pipeline, trend } from '@/lib/data'
import { api, type Candidato } from '@/lib/api'
import { useApi } from '@/lib/useApi'

const BRAND = '#E8521E'
const TEAL = '#0F766E'
const estadoColor: Record<string, string> = {
  Preseleccionado: '#6366F1',
  'En revisión': '#F59E0B',
  Rechazado: '#F43F5E',
  Contratado: '#0F766E',
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="p-5">
      <h2 className="mb-4 font-display text-base font-semibold text-ink">{title}</h2>
      {children}
    </Card>
  )
}

export default function Reportes() {
  const { data } = useApi<Candidato[]>(api.candidatos)

  const porEstado = useMemo(() => {
    const m = new Map<string, number>()
    for (const c of data ?? []) m.set(c.estado, (m.get(c.estado) || 0) + 1)
    return [...m.entries()].map(([name, value]) => ({ name, value }))
  }, [data])

  const pipeData = pipeline.map((p) => ({ name: p.label, value: p.count }))

  return (
    <>
      <PageHeader
        title="Reportes"
        subtitle="Indicadores del proceso de reclutamiento."
        actions={<Button variant="primary" icon={Download}>Exportar PDF</Button>}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Pipeline por etapa">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={pipeData} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B7280' }} interval={0} angle={-12} textAnchor="end" height={48} />
              <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} allowDecimals={false} />
              <Tooltip cursor={{ fill: '#F4F5F7' }} contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 12 }} />
              <Bar dataKey="value" fill={BRAND} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Candidatos por estado">
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={220}>
              <PieChart>
                <Pie data={porEstado} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={82} paddingAngle={2}>
                  {porEstado.map((e) => <Cell key={e.name} fill={estadoColor[e.name] || '#CBD5E1'} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <ul className="flex-1 space-y-2">
              {porEstado.map((e) => (
                <li key={e.name} className="flex items-center gap-2 text-[13px]">
                  <span className="size-2.5 rounded-full" style={{ background: estadoColor[e.name] || '#CBD5E1' }} />
                  <span className="flex-1 text-ink/80">{e.name}</span>
                  <span className="nums font-semibold text-ink">{e.value}</span>
                </li>
              ))}
              {porEstado.length === 0 && <li className="text-sm text-muted">Cargando…</li>}
            </ul>
          </div>
        </Panel>

        <Panel title="Tendencia de candidatos y proyección">
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={trend} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gCand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={BRAND} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={BRAND} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F3" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 11, fill: '#6B7280' }} />
              <YAxis tick={{ fontSize: 11, fill: '#6B7280' }} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 12 }} />
              <Area type="monotone" dataKey="candidatos" stroke={BRAND} strokeWidth={2} fill="url(#gCand)" />
              <Line type="monotone" dataKey="proy" stroke={TEAL} strokeWidth={2} strokeDasharray="5 4" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div className="mt-2 flex gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: BRAND }} /> Candidatos</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4" style={{ background: TEAL }} /> Proyección</span>
          </div>
        </Panel>

        <Panel title="Resumen">
          <div className="grid grid-cols-2 gap-4">
            {[
              ['Procesos activos', '17'],
              ['Candidatos totales', String((data ?? []).length || '—')],
              ['Tasa de contratación', '5.3%'],
              ['Días promedio a oferta', '18'],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl border border-line bg-panel p-4">
                <div className="nums font-display text-2xl font-semibold text-ink">{v}</div>
                <div className="mt-1 text-[13px] text-muted">{l}</div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  )
}

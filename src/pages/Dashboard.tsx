import { Link } from 'react-router-dom'
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import {
  Briefcase,
  Users,
  Target,
  Timer,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  RefreshCw,
  Download,
} from 'lucide-react'
import { Card, PageHeader, Button, Avatar, Badge } from '@/components/ui'
import { kpis, pipeline, trend, movimientos, pendientes } from '@/lib/data'
import { cn } from '@/lib/utils'

const kpiIcons = { briefcase: Briefcase, users: Users, target: Target, timer: Timer }

const stageAccent: Record<string, string> = {
  zinc: 'bg-zinc-300',
  amber: 'bg-amber-400',
  brand: 'bg-brand',
  indigo: 'bg-indigo-400',
  teal: 'bg-teal-500',
}

function Pipeline() {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between px-5 pt-4">
        <div>
          <h2 className="font-display text-base font-semibold text-ink">Pipeline de contratación</h2>
          <p className="text-[13px] text-muted">28 personas en movimiento esta semana</p>
        </div>
        <Badge tone="teal" dot>
          Flujo saludable
        </Badge>
      </div>
      <div className="flex items-stretch gap-1 overflow-x-auto scroll-thin px-3 pb-5 pt-4">
        {pipeline.map((s, i) => (
          <div key={s.key} className="flex min-w-0 flex-1 items-center">
            <div className="min-w-[120px] flex-1 rounded-xl px-3 py-2 transition-colors hover:bg-panel">
              <div className={cn('mb-2 h-1 w-8 rounded-full', stageAccent[s.tone])} />
              <div className="font-display text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink nums">
                {s.count}
              </div>
              <div className="mt-1.5 text-[13px] font-medium text-muted">{s.label}</div>
            </div>
            {i < pipeline.length - 1 && (
              <ChevronRight className="mx-0.5 size-4 shrink-0 text-zinc-300" />
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}

function Kpi({ k }: { k: (typeof kpis)[number] }) {
  const Icon = kpiIcons[k.icon as keyof typeof kpiIcons]
  const up = k.delta >= 0
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <span className="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
          <Icon className="size-[18px]" />
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-0.5 text-xs font-medium',
            up ? 'text-teal-600' : 'text-rose-500',
          )}
        >
          {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {Math.abs(k.delta)}%
        </span>
      </div>
      <div className="mt-3 font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink nums">
        {k.value}
      </div>
      <div className="mt-1.5 text-[13px] text-muted">{k.label}</div>
    </Card>
  )
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 text-xs shadow-pop">
      <div className="mb-1 font-medium text-ink">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-muted">
          <span className="size-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize">{p.name}:</span>
          <span className="nums font-medium text-ink">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

function TrendChart() {
  return (
    <Card className="p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-semibold text-ink">Candidatos y contrataciones</h2>
          <p className="text-[13px] text-muted">Últimos 12 meses · proyección punteada a 3 meses</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-brand" /> Candidatos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-teal-500" /> Contratados
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0 w-3.5 border-t-2 border-dashed border-indigo-400" /> Proyección
          </span>
        </div>
      </div>
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={trend} margin={{ top: 6, right: 6, bottom: 0, left: -18 }}>
            <defs>
              <linearGradient id="gBrand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E8521E" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#E8521E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#EEF0F2" />
            <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: '#9A9FA5', fontSize: 12 }} dy={6} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: '#9A9FA5', fontSize: 12 }} width={40} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#E7E9EC' }} />
            <Area
              type="monotone"
              dataKey="candidatos"
              name="candidatos"
              stroke="#E8521E"
              strokeWidth={2.5}
              fill="url(#gBrand)"
              connectNulls
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="contratados"
              name="contratados"
              stroke="#0F766E"
              strokeWidth={2.5}
              dot={false}
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="proy"
              name="proyección"
              stroke="#818CF8"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              connectNulls
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

function Aprobaciones() {
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-ink">Esperan al cliente</h2>
        <Link to="/admin/perfiles/pendientes" className="text-[13px] font-medium text-brand hover:underline">
          Ver todo
        </Link>
      </div>
      <ul className="space-y-1">
        {pendientes.map((p) => (
          <li
            key={p.id}
            className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-panel"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-medium text-ink">{p.puesto}</span>
                {p.urgente && <Badge tone="rose">Urgente</Badge>}
              </div>
              <div className="truncate text-xs text-muted">
                {p.cliente} · {p.salario}
              </div>
            </div>
            <Badge tone={p.dias > 10 ? 'rose' : 'amber'}>{p.dias} días</Badge>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function Actividad() {
  return (
    <Card className="p-5">
      <h2 className="mb-4 font-display text-base font-semibold text-ink">Actividad reciente</h2>
      <ol className="relative space-y-4 before:absolute before:left-[11px] before:top-1 before:h-[calc(100%-1rem)] before:w-px before:bg-line">
        {movimientos.map((m, i) => (
          <li key={i} className="relative flex gap-3 pl-0">
            <span className="z-10 mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-line bg-surface">
              <span className="size-2 rounded-full bg-brand" />
            </span>
            <div className="min-w-0">
              <div className="text-[13px] leading-snug text-ink">
                <span className="text-muted">{m.from}</span>
                <ChevronRight className="mx-1 inline size-3 text-zinc-300" />
                <span className="font-medium">{m.to}</span>
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                <Avatar name={m.user} size={16} />
                {m.user} · {m.when}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}

export default function Dashboard() {
  return (
    <>
      <PageHeader
        title="Panel"
        subtitle="Resumen ejecutivo del reclutamiento — al 12 de noviembre"
        actions={
          <>
            <Button icon={RefreshCw}>Actualizar</Button>
            <Button variant="primary" icon={Download}>
              Exportar
            </Button>
          </>
        }
      />

      <div className="space-y-5">
        <Pipeline />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k) => (
            <Kpi key={k.label} k={k} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TrendChart />
          </div>
          <div className="space-y-5">
            <Aprobaciones />
          </div>
        </div>

        <Actividad />
      </div>
    </>
  )
}

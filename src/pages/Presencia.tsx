import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Sparkles,
  ScanSearch,
  Users2,
  Brain,
  LineChart,
  Building2,
  ShieldCheck,
  WifiOff,
  Download,
  CheckCircle2,
} from 'lucide-react'

/* ──────────────────────────────────────────────────────────
   Sitio de Presencia — página pública del proyecto.
   Comunica qué es el proyecto y qué servicios ofrece, y da
   entrada a las dos áreas por rol (administrador y cliente).
   ────────────────────────────────────────────────────────── */

/** Etapas del pipeline de contratación — el elemento visual distintivo. */
const ETAPAS = [
  { n: 128, label: 'CV recibidos', tone: 'zinc' },
  { n: 74, label: 'Analizados con IA', tone: 'brand' },
  { n: 31, label: 'Preseleccionados', tone: 'amber' },
  { n: 12, label: 'En evaluación', tone: 'teal' },
  { n: 4, label: 'Contratados', tone: 'ink' },
] as const

const toneDot: Record<string, string> = {
  zinc: 'bg-zinc-300',
  brand: 'bg-brand',
  amber: 'bg-amber-400',
  teal: 'bg-teal-500',
  ink: 'bg-ink',
}

const SERVICIOS = [
  {
    icon: Sparkles,
    title: 'Perfiles de vacante con IA',
    desc: 'Genera y publica perfiles de puesto; el cliente los aprueba desde su propio portal.',
  },
  {
    icon: ScanSearch,
    title: 'Análisis de CV',
    desc: 'Lectura y extracción automática de datos del CV con porcentaje de match contra la vacante.',
  },
  {
    icon: Users2,
    title: 'Candidatos y seguimiento',
    desc: 'Cartera de candidatos con estados, preselección y trazabilidad de cada movimiento.',
  },
  {
    icon: Brain,
    title: 'Evaluación y psicometría',
    desc: 'Aplicación de pruebas y evaluaciones con resultados centralizados por candidato.',
  },
  {
    icon: LineChart,
    title: 'Panel directivo',
    desc: 'Indicadores de pipeline, tasa de contratación y tendencia con proyección.',
  },
  {
    icon: Building2,
    title: 'Gestión de clientes',
    desc: 'Cada cliente ve el avance de sus vacantes y aprueba a los candidatos presentados.',
  },
]

const STACK = ['React 18', 'TypeScript', 'Vite 5', 'Tailwind CSS', 'PWA / Workbox', 'REST API']

function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5">
        <span className="grid size-9 place-items-center rounded-xl bg-brand font-display text-lg font-bold text-white shadow-sm">
          B
        </span>
        <div className="leading-tight">
          <div className="font-display text-[15px] font-semibold text-ink">Bausen</div>
          <div className="text-[11px] text-muted">Reclutamiento</div>
        </div>
        <nav className="ml-6 hidden items-center gap-5 text-sm text-ink/70 md:flex">
          <a href="#proyecto" className="hover:text-ink">El proyecto</a>
          <a href="#servicios" className="hover:text-ink">Servicios</a>
          <a href="#acceso" className="hover:text-ink">Acceso</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/cliente"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink/80 hover:bg-zinc-100 hover:text-ink sm:inline-flex"
          >
            Acceso de cliente
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-ink/90"
          >
            Entrar <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}

function PipelineHero() {
  const max = Math.max(...ETAPAS.map((e) => e.n))
  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="font-display text-sm font-semibold text-ink">Pipeline de contratación</div>
          <div className="text-xs text-muted">Un proceso, de CV a contratación</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 ring-1 ring-inset ring-teal-600/15">
          <span className="size-1.5 rounded-full bg-teal-500" /> En vivo
        </span>
      </div>

      <div className="flex items-end gap-2 sm:gap-3">
        {ETAPAS.map((e, i) => (
          <div key={e.label} className="flex flex-1 flex-col items-center">
            <div className="flex h-36 w-full items-end justify-center">
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-zinc-100 to-zinc-50 ring-1 ring-inset ring-line"
                style={{ height: `${Math.round((e.n / max) * 100)}%` }}
              >
                <div className="flex flex-col items-center pt-2.5">
                  <span className={`mb-1 size-2 rounded-full ${toneDot[e.tone]}`} />
                  <span className="nums font-display text-lg font-semibold tabular-nums text-ink">{e.n}</span>
                </div>
              </div>
            </div>
            <span className="mt-2 text-center text-[10.5px] leading-tight text-muted sm:text-[11px]">
              {e.label}
            </span>
            {i < ETAPAS.length - 1 && null}
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
        <div>
          <div className="nums font-display text-xl font-semibold text-ink">3.1%</div>
          <div className="text-[11px] text-muted">CV → contratación</div>
        </div>
        <div>
          <div className="nums font-display text-xl font-semibold text-teal-700">18 d</div>
          <div className="text-[11px] text-muted">tiempo a oferta</div>
        </div>
        <div>
          <div className="nums font-display text-xl font-semibold text-brand">92%</div>
          <div className="text-[11px] text-muted">match promedio top</div>
        </div>
      </div>
    </div>
  )
}

function PwaChip({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink/80">
      <Icon className="size-3.5 text-teal-600" />
      {children}
    </span>
  )
}

export default function Presencia() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <TopBar />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
              <Sparkles className="size-3.5 text-brand" />
              Proyecto Integrador · Aplicaciones web progresivas
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl">
              El reclutamiento de Bausen,
              <br />
              de extremo a extremo.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              Una plataforma para gestionar vacantes, candidatos y evaluaciones en un solo flujo —
              con análisis de CV, panel directivo y un portal donde cada cliente aprueba a sus
              candidatos. Instalable como app y disponible sin conexión.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-black/[0.04] transition-colors hover:bg-brand-600"
              >
                Entrar como administrador <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/cliente"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-panel"
              >
                Acceso de cliente
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <PwaChip icon={Download}>Instalable</PwaChip>
              <PwaChip icon={WifiOff}>Funciona sin conexión</PwaChip>
              <PwaChip icon={ShieldCheck}>Acceso por rol</PwaChip>
            </div>
          </div>

          <PipelineHero />
        </div>
      </section>

      {/* El proyecto */}
      <section id="proyecto" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink">El proyecto</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Rediseño del sistema de reclutamiento y selección de personal de Bausen, construido
                como <strong className="font-semibold text-ink">aplicación web progresiva</strong>.
                Reúne el proceso completo —desde la captura de CVs hasta la contratación— en una
                interfaz única, con áreas separadas para el equipo interno y para los clientes.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {STACK.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-bg px-2.5 py-1 text-[12px] font-medium text-ink/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['Instalable', 'Se añade a la pantalla de inicio como una app nativa.'],
                ['Offline-first', 'La interfaz y los últimos datos quedan en caché con un service worker.'],
                ['Basado en API', 'El módulo principal consume un servicio REST para sus datos.'],
                ['Por roles', 'Administrador y cliente ven apartados distintos.'],
                ['Responsivo', 'Mismo sistema de diseño en escritorio y móvil.'],
                ['Versionado', 'Código y cambios bajo control de versiones en Git.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-line bg-bg p-4">
                  <CheckCircle2 className="size-[18px] text-teal-600" />
                  <div className="mt-2 text-sm font-semibold text-ink">{t}</div>
                  <div className="mt-0.5 text-[12.5px] leading-snug text-muted">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="mx-auto max-w-6xl px-5 py-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink">
            Servicios desarrollados
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Los módulos que componen la plataforma. Cada uno resuelve una parte del proceso de
            reclutamiento y se conecta con los demás.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow hover:shadow-pop"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-600/10">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-[15px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Acceso */}
      <section id="acceso" className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              to="/admin"
              className="group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-brand-50 to-surface p-6 shadow-card transition-shadow hover:shadow-pop"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-700">
                <ShieldCheck className="size-4" /> Equipo interno
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">Administrador</h3>
              <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted">
                Panel directivo, perfiles, candidatos, análisis de CV y evaluaciones. Control total
                del proceso.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                Entrar al panel <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              to="/cliente"
              className="group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-teal-50 to-surface p-6 shadow-card transition-shadow hover:shadow-pop"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-700">
                <Building2 className="size-4" /> Empresas cliente
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">Cliente</h3>
              <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted">
                Revisa el avance de tus vacantes y aprueba a los candidatos que te presentamos, desde
                tu propio portal.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                Entrar al portal <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted sm:flex-row">
          <span>Bausen · Reclutamiento — Proyecto Integrador 10° cuatrimestre</span>
          <span>Aplicaciones web progresivas · UVT</span>
        </div>
      </footer>
    </div>
  )
}

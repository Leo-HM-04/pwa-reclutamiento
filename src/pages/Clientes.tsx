import { useMemo, useState } from 'react'
import { Search, Building2, Plus, RefreshCw, Mail } from 'lucide-react'
import { Card, PageHeader, Button, Badge, Avatar } from '@/components/ui'
import { api, type Cliente } from '@/lib/api'
import { useApi } from '@/lib/useApi'

export default function Clientes() {
  const { data, loading, refetch } = useApi<Cliente[]>(api.clientes)
  const [q, setQ] = useState('')

  const lista = useMemo(() => {
    const base = data ?? []
    const t = q.trim().toLowerCase()
    return t ? base.filter((c) => c.nombre.toLowerCase().includes(t) || c.sector.toLowerCase().includes(t)) : base
  }, [data, q])

  const totalProcesos = (data ?? []).reduce((n, c) => n + c.procesosActivos, 0)

  return (
    <>
      <PageHeader
        title="Clientes"
        subtitle="Empresas con las que Bausen tiene procesos de reclutamiento activos."
        actions={
          <>
            <Button icon={RefreshCw} onClick={() => refetch()}>Actualizar</Button>
            <Button variant="primary" icon={Plus}>Nuevo cliente</Button>
          </>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-3 p-4">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><Building2 className="size-5" /></span>
          <div><div className="nums font-display text-xl font-semibold text-ink">{loading ? '—' : (data ?? []).length}</div><div className="text-[13px] text-muted">Clientes</div></div>
        </Card>
        <Card className="flex items-center gap-3 p-4">
          <span className="grid size-10 place-items-center rounded-xl bg-teal-50 text-teal-600"><Building2 className="size-5" /></span>
          <div><div className="nums font-display text-xl font-semibold text-ink">{loading ? '—' : totalProcesos}</div><div className="text-[13px] text-muted">Procesos activos</div></div>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 border-b border-line p-3">
          <label className="relative flex min-w-[220px] flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre o sector…"
              className="h-9 w-full rounded-lg border border-line bg-panel pl-9 pr-3 text-sm placeholder:text-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </label>
        </div>
        <div className="overflow-x-auto scroll-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="px-5 py-2.5 font-medium">Empresa</th>
                <th className="px-5 py-2.5 font-medium">Sector</th>
                <th className="px-5 py-2.5 font-medium">Procesos</th>
                <th className="px-5 py-2.5 font-medium">Contacto</th>
              </tr>
            </thead>
            <tbody>
              {loading && Array.from({ length: 4 }).map((_, i) => (
                <tr key={i} className="border-t border-line"><td className="px-5 py-3" colSpan={4}><span className="block h-5 w-full animate-pulse rounded bg-zinc-100" /></td></tr>
              ))}
              {!loading && lista.map((c) => (
                <tr key={c.id} className="border-t border-line transition-colors hover:bg-panel">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={c.nombre} size={32} />
                      <span className="font-medium text-ink">{c.nombre}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3"><Badge tone="neutral">{c.sector}</Badge></td>
                  <td className="px-5 py-3"><span className="nums font-display font-semibold text-ink">{c.procesosActivos}</span></td>
                  <td className="px-5 py-3">
                    <a href={`mailto:${c.contacto}`} className="inline-flex items-center gap-1.5 text-[13px] text-brand hover:underline">
                      <Mail className="size-3.5" /> {c.contacto}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

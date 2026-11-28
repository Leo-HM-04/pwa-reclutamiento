import { useLocation, Link } from 'react-router-dom'
import { Hammer, ArrowLeft } from 'lucide-react'
import { NAV } from '@/lib/nav'
import { Button } from '@/components/ui'

export default function Placeholder() {
  const { pathname } = useLocation()
  const label = NAV.flatMap((g) => g.items).find((i) => i.to === pathname)?.label ?? 'Esta sección'

  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="max-w-sm text-center">
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand">
          <Hammer className="size-7" />
        </span>
        <h2 className="font-display text-xl font-semibold text-ink">{label}</h2>
        <p className="mt-1.5 text-sm text-muted">
          Esta pantalla todavía no está construida en el prototipo. Dime cuál quieres que arme a detalle y la
          diseñamos juntos.
        </p>
        <Link to="/admin" className="mt-5 inline-block">
          <Button icon={ArrowLeft}>Volver al panel</Button>
        </Link>
      </div>
    </div>
  )
}

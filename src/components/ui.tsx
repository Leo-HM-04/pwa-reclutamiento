import type { ReactNode } from 'react'
import { cn, initials, avatarTone } from '@/lib/utils'

/* ── Button ─────────────────────────────────────────────── */
type BtnVariant = 'primary' | 'outline' | 'ghost' | 'danger'
type BtnSize = 'sm' | 'md'

export function Button({
  children,
  variant = 'outline',
  size = 'md',
  icon: Icon,
  className,
  ...rest
}: {
  children?: ReactNode
  variant?: BtnVariant
  size?: BtnSize
  icon?: React.ComponentType<{ className?: string }>
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const variants: Record<BtnVariant, string> = {
    primary: 'bg-brand text-white hover:bg-brand-600 shadow-sm ring-1 ring-black/[0.04]',
    outline: 'bg-surface text-ink border border-line hover:bg-panel',
    ghost: 'text-muted hover:text-ink hover:bg-zinc-100',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 shadow-sm',
  }
  const sizes: Record<BtnSize, string> = {
    sm: 'h-8 px-3 text-[13px] gap-1.5',
    md: 'h-9 px-3.5 text-sm gap-2',
  }
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {Icon && <Icon className={size === 'sm' ? 'size-3.5' : 'size-4'} />}
      {children}
    </button>
  )
}

/* ── Card ───────────────────────────────────────────────── */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-2xl border border-line bg-surface shadow-card', className)}>{children}</div>
  )
}

/* ── Badge ──────────────────────────────────────────────── */
type Tone = 'brand' | 'teal' | 'amber' | 'rose' | 'neutral' | 'indigo'
const toneMap: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-700 ring-brand-600/15',
  teal: 'bg-teal-50 text-teal-700 ring-teal-600/15',
  amber: 'bg-amber-50 text-amber-700 ring-amber-600/15',
  rose: 'bg-rose-50 text-rose-700 ring-rose-600/15',
  neutral: 'bg-zinc-100 text-zinc-600 ring-zinc-500/15',
  indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-600/15',
}
export function Badge({
  children,
  tone = 'neutral',
  dot = false,
  className,
}: {
  children: ReactNode
  tone?: Tone
  dot?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        toneMap[tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  )
}

/* ── Avatar ─────────────────────────────────────────────── */
export function Avatar({ name, size = 28 }: { name: string; size?: number }) {
  return (
    <span
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-semibold', avatarTone(name))}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      title={name}
    >
      {initials(name)}
    </span>
  )
}

/* ── Page header ────────────────────────────────────────── */
export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string
  subtitle?: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-[26px] font-semibold tracking-[-0.01em] text-ink">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

/* ── Match score chip (recruitment-specific) ────────────── */
export function Match({ value }: { value: number }) {
  const tone = value >= 85 ? 'text-teal-700' : value >= 70 ? 'text-amber-700' : 'text-zinc-500'
  return <span className={cn('nums font-display text-sm font-semibold tabular-nums', tone)}>{value}%</span>
}

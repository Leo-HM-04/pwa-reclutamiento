/* ──────────────────────────────────────────────────────────
   Cliente de API del módulo principal.

   El frontend consume un servicio REST (json-server en
   desarrollo; el backend DRF de Bausen en producción). La URL
   base es configurable por variable de entorno.

   Si el servicio no responde (sin conexión o API apagada), cae
   de forma controlada a los datos semilla incluidos en el
   bundle, marcando el origen como 'local'. Así la PWA sigue
   siendo útil offline.
   ────────────────────────────────────────────────────────── */
import seed from '../../api/db.json'

export type Estado = 'Preseleccionado' | 'En revisión' | 'Rechazado' | 'Contratado'

export interface Candidato {
  id: number
  nombre: string
  email: string
  telefono: string
  puesto: string
  cliente: string
  match: number
  estado: Estado
  fuente: string
  cv: string
  actualizado: string
}

export interface Perfil {
  id: number
  puesto: string
  cliente: string
  etapa: string
  candidatos: number
  responsable: string
  estado: string
  vacantes: number
  salario: string
}

export interface Cliente {
  id: number
  nombre: string
  sector: string
  procesosActivos: number
  contacto: string
}

export interface Aprobacion {
  id: number
  perfilId: number
  puesto: string
  cliente: string
  candidatos: number
  enviado: string
  estado: 'pendiente' | 'aprobado' | 'cambios'
  dias: number
}

/** Origen de los datos entregados por una llamada. */
export type Source = 'api' | 'local'
export interface Result<T> {
  data: T
  source: Source
}

/** URL base del servicio REST (sin barra final). */
export const API_BASE =
  ((import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:3001').replace(/\/$/, '')

async function get<T>(path: string, fallback: T): Promise<Result<T>> {
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 4000)
    const res = await fetch(`${API_BASE}${path}`, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' },
    })
    clearTimeout(timer)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return { data: (await res.json()) as T, source: 'api' }
  } catch {
    return { data: fallback, source: 'local' }
  }
}

export const api = {
  candidatos: () => get<Candidato[]>('/candidatos', seed.candidatos as Candidato[]),
  perfiles: () => get<Perfil[]>('/perfiles', seed.perfiles as Perfil[]),
  clientes: () => get<Cliente[]>('/clientes', seed.clientes as Cliente[]),
  aprobaciones: () => get<Aprobacion[]>('/aprobaciones', seed.aprobaciones as Aprobacion[]),
}

/** Actualiza el estado de un candidato en el servicio (PATCH). */
export async function patchCandidato(id: number, patch: Partial<Candidato>): Promise<Candidato | null> {
  try {
    const res = await fetch(`${API_BASE}/candidatos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.json()) as Candidato
  } catch {
    return null
  }
}

/** Crea un perfil de vacante en el servicio (POST). */
export async function postPerfil(perfil: Partial<Perfil>): Promise<Perfil | null> {
  try {
    const res = await fetch(`${API_BASE}/perfiles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(perfil),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.json()) as Perfil
  } catch {
    return null
  }
}

/** Actualiza el estado de una aprobación (PATCH) desde el portal de cliente. */
export async function patchAprobacion(id: number, patch: Partial<Aprobacion>): Promise<Aprobacion | null> {
  try {
    const res = await fetch(`${API_BASE}/aprobaciones/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return (await res.json()) as Aprobacion
  } catch {
    return null
  }
}

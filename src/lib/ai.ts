/* ──────────────────────────────────────────────────────────
   Cliente de IA del frontend.

   Habla con el proxy local (server/ai.mjs), que es quien guarda
   la llave y contacta al gateway "IA Local Bausen". El frontend
   NUNCA maneja la API key.
   ────────────────────────────────────────────────────────── */

export const AI_BASE =
  ((import.meta.env.VITE_AI_URL as string | undefined) || 'http://localhost:8787').replace(/\/$/, '')

export interface PerfilIA {
  resumen: string
  responsabilidades: string[]
  requisitos: string[]
  habilidades_tecnicas: string[]
  habilidades_blandas: string[]
  beneficios: string[]
  rango_salarial: string
}

export interface AnalisisCV {
  datos: {
    nombre: string
    email: string
    telefono: string
    ubicacion: string
    anios_experiencia: number
  }
  resumen: string
  habilidades: string[]
  experiencia: { puesto: string; empresa: string; periodo: string }[]
  match: { puntaje: number; fortalezas: string[]; brechas: string[] }
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${AI_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data?.error || `Error ${res.status}`)
  return data as T
}

/** Comprueba que el servicio de IA está disponible. */
export async function aiHealth(): Promise<{ ready: boolean; model?: string }> {
  try {
    const res = await fetch(`${AI_BASE}/ai/health`, { signal: AbortSignal.timeout(20000) })
    if (!res.ok) return { ready: false }
    return await res.json()
  } catch {
    return { ready: false }
  }
}

export function generarPerfil(input: {
  puesto: string
  empresa?: string
  modalidad?: string
  seniority?: string
  notas?: string
}) {
  return post<{ perfil: PerfilIA | null; texto?: string; aviso?: string; usage?: any }>(
    '/ai/generate-profile',
    input,
  )
}

export function analizarCV(input: { cv: string; puesto?: string }) {
  return post<{ analisis: AnalisisCV | null; texto?: string; aviso?: string; usage?: any }>(
    '/ai/analyze-cv',
    input,
  )
}

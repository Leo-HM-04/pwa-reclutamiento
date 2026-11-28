/**
 * Proxy de IA del prototipo — "IA Local Bausen".
 *
 * Mantiene la API key del lado servidor (regla de BAUSEN_AI.md: el frontend
 * nunca debe recibir la llave) y expone endpoints de alto nivel que el
 * frontend consume. Habla con el gateway OpenAI-compatible de Bausen
 * (POST /v1/chat/completions).
 *
 * Arranque: node server/ai.mjs   (lee .env del raíz del proyecto)
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function loadEnv() {
  const out = {}
  try {
    const txt = fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8')
    for (const line of txt.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
      if (m) out[m[1]] = m[2]
    }
  } catch {
    /* sin .env: se usan process.env o los defaults */
  }
  return out
}

const env = { ...loadEnv(), ...process.env }
const OLLAMA_URL = (env.OLLAMA_URL || 'https://ai.bausen.mx').replace(/\/+$/, '').replace(/\/v1$/, '')
const API_KEY = env.PROXY_API_KEY || ''
const MODEL = env.OLLAMA_MODEL || 'qwen3.5:9b'
const PORT = Number(env.AI_PORT || 8787)

/* ── Gateway ──────────────────────────────────────── */
async function chat(messages, { temperature = 0.2, maxTokens = 2048 } = {}) {
  if (!API_KEY) throw new Error('PROXY_API_KEY no configurada en .env')
  const res = await fetch(`${OLLAMA_URL}/v1/chat/completions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages,
      stream: false,
      temperature,
      max_tokens: maxTokens,
      reasoning_effort: 'none',
    }),
  })
  if (!res.ok) throw new Error(`gateway HTTP ${res.status}`)
  const data = await res.json()
  return {
    content: data.choices?.[0]?.message?.content ?? '',
    usage: data.usage ?? {},
  }
}

/** Extrae el primer objeto JSON del texto (tolera cercos de código y ruido). */
function parseJSON(text) {
  let t = String(text).trim()
  t = t.replace(/^```(?:json)?/i, '').replace(/```\s*$/, '').trim()
  const s = t.indexOf('{')
  const e = t.lastIndexOf('}')
  if (s >= 0 && e > s) t = t.slice(s, e + 1)
  return JSON.parse(t)
}

/* ── Prompts ──────────────────────────────────────── */
const SYS = 'Eres un reclutador senior de Bausen (reclutamiento y selección en México). ' +
  'Respondes SIEMPRE en español y SOLO con JSON válido, sin markdown, sin texto adicional ni explicaciones.'

function promptPerfil({ puesto, empresa, modalidad, seniority, notas }) {
  return (
    `Genera un perfil de vacante para el puesto "${puesto || 'Sin especificar'}"` +
    (empresa ? ` en la empresa "${empresa}"` : '') +
    (seniority ? `, nivel ${seniority}` : '') +
    (modalidad ? `, modalidad ${modalidad}` : '') +
    (notas ? `. Consideraciones: ${notas}` : '') +
    '. Devuelve EXACTAMENTE este JSON:\n' +
    '{"resumen": string (2-3 frases), "responsabilidades": string[5-7], ' +
    '"requisitos": string[4-6], "habilidades_tecnicas": string[4-6], ' +
    '"habilidades_blandas": string[3-5], "beneficios": string[3-5], ' +
    '"rango_salarial": string (en MXN mensual, aproximado)}'
  )
}

function promptCV({ cv, puesto }) {
  return (
    'Analiza el siguiente CV' +
    (puesto ? ` para la vacante "${puesto}"` : '') +
    ' y devuelve EXACTAMENTE este JSON:\n' +
    '{"datos": {"nombre": string, "email": string, "telefono": string, "ubicacion": string, ' +
    '"anios_experiencia": number}, "resumen": string (2-3 frases), ' +
    '"habilidades": string[5-10], "experiencia": [{"puesto": string, "empresa": string, "periodo": string}], ' +
    '"match": {"puntaje": number (0-100), "fortalezas": string[2-4], "brechas": string[1-3]}}\n\n' +
    'CV:\n"""\n' + String(cv || '').slice(0, 8000) + '\n"""'
  )
}

/* ── HTTP ─────────────────────────────────────────── */
function send(res, code, obj) {
  const body = JSON.stringify(obj)
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  })
  res.end(body)
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = ''
    req.on('data', (c) => (data += c))
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {})
      } catch {
        resolve({})
      }
    })
  })
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {})
  const url = req.url || ''

  try {
    if (req.method === 'GET' && url.startsWith('/ai/health')) {
      const r = await fetch(`${OLLAMA_URL}/v1/models`, {
        headers: { Authorization: `Bearer ${API_KEY}` },
      })
      const ok = r.ok
      const data = ok ? await r.json() : null
      return send(res, 200, {
        ready: ok && Array.isArray(data?.data),
        model: MODEL,
        modelos: ok ? (data.data || []).map((m) => m.id) : [],
      })
    }

    if (req.method === 'POST' && url.startsWith('/ai/generate-profile')) {
      const input = await readBody(req)
      const { content, usage } = await chat(
        [
          { role: 'system', content: SYS },
          { role: 'user', content: promptPerfil(input) },
        ],
        { temperature: 0.3, maxTokens: 1600 },
      )
      try {
        return send(res, 200, { perfil: parseJSON(content), usage })
      } catch {
        return send(res, 200, { perfil: null, texto: content, usage, aviso: 'La IA no devolvió JSON válido.' })
      }
    }

    if (req.method === 'POST' && url.startsWith('/ai/analyze-cv')) {
      const input = await readBody(req)
      if (!input.cv || String(input.cv).trim().length < 20) {
        return send(res, 400, { error: 'Pega el texto del CV (mínimo 20 caracteres).' })
      }
      const { content, usage } = await chat(
        [
          { role: 'system', content: SYS },
          { role: 'user', content: promptCV(input) },
        ],
        { temperature: 0.2, maxTokens: 1800 },
      )
      try {
        return send(res, 200, { analisis: parseJSON(content), usage })
      } catch {
        return send(res, 200, { analisis: null, texto: content, usage, aviso: 'La IA no devolvió JSON válido.' })
      }
    }

    return send(res, 404, { error: 'Ruta no encontrada' })
  } catch (err) {
    return send(res, 502, { error: 'Fallo al contactar la IA', detalle: String(err.message || err) })
  }
})

server.listen(PORT, () => {
  console.log(`[ai] proxy "IA Local Bausen" en http://localhost:${PORT}  (modelo ${MODEL})`)
  if (!API_KEY) console.warn('[ai] ADVERTENCIA: PROXY_API_KEY vacía — configura .env')
})

import { useCallback, useEffect, useState } from 'react'
import type { Result, Source } from './api'

/**
 * Hook para consumir el cliente de API con estados de carga, error y origen
 * de los datos (api/local). Expone `refetch` para reintentar.
 */
export function useApi<T>(fn: () => Promise<Result<T>>) {
  const [data, setData] = useState<T | null>(null)
  const [source, setSource] = useState<Source | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // `fn` se recrea en cada render; lo fijamos con un ref implícito vía useCallback
  // en el componente que lo use. Aquí dependemos de la identidad de `fn`.
  const run = useCallback(() => {
    let vivo = true
    setLoading(true)
    setError(null)
    fn()
      .then((r) => {
        if (!vivo) return
        setData(r.data)
        setSource(r.source)
      })
      .catch((e) => vivo && setError(String(e)))
      .finally(() => vivo && setLoading(false))
    return () => {
      vivo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const cleanup = run()
    return cleanup
  }, [run])

  return { data, source, loading, error, refetch: run }
}

import { useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { Download, RefreshCw, CheckCircle2, X } from 'lucide-react'
import { Button } from '@/components/ui'

/** Evento beforeinstallprompt (no tipado en lib.dom estándar). */
type InstallEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

/**
 * Orquesta el ciclo de vida de la PWA:
 *  - registra el service worker y avisa cuando hay una actualización lista,
 *  - confirma una sola vez que la app quedó disponible sin conexión,
 *  - ofrece instalar la app cuando el navegador lo permite.
 */
export function PwaManager() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setInstallEvent(e as InstallEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setInstallEvent(null)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function install() {
    if (!installEvent) return
    await installEvent.prompt()
    const choice = await installEvent.userChoice
    if (choice.outcome === 'accepted') setInstalled(true)
    setInstallEvent(null)
  }

  const canInstall = !!installEvent && !installed

  if (!needRefresh && !offlineReady && !canInstall) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-2 p-4 sm:items-end">
      {needRefresh && (
        <div className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl border border-line bg-surface p-3 shadow-pop">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
            <RefreshCw className="size-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink">Nueva versión disponible</p>
            <p className="text-xs text-muted">Recarga para aplicar los cambios.</p>
          </div>
          <Button size="sm" variant="primary" onClick={() => updateServiceWorker(true)}>
            Actualizar
          </Button>
          <button
            aria-label="Descartar"
            className="shrink-0 rounded-md p-1 text-muted hover:bg-zinc-100 hover:text-ink"
            onClick={() => setNeedRefresh(false)}
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {offlineReady && !needRefresh && (
        <div className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl border border-line bg-surface p-3 shadow-pop">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700">
            <CheckCircle2 className="size-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink">Disponible también sin internet</p>
            <p className="text-xs text-muted">La app se guardó en tu dispositivo; podrás usarla aunque te quedes sin conexión.</p>
          </div>
          <button
            aria-label="Cerrar"
            className="shrink-0 rounded-md p-1 text-muted hover:bg-zinc-100 hover:text-ink"
            onClick={() => setOfflineReady(false)}
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {canInstall && !needRefresh && !offlineReady && (
        <div className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl border border-line bg-surface p-3 shadow-pop">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand text-white">
            <Download className="size-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink">Instalar Bausen Reclutamiento</p>
            <p className="text-xs text-muted">Acceso directo y pantalla completa, como una app.</p>
          </div>
          <Button size="sm" variant="primary" onClick={install}>
            Instalar
          </Button>
          <button
            aria-label="Ahora no"
            className="shrink-0 rounded-md p-1 text-muted hover:bg-zinc-100 hover:text-ink"
            onClick={() => setInstallEvent(null)}
          >
            <X className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}

# Bausen · Reclutamiento — PWA

Aplicación web progresiva (PWA) para la gestión del proceso de reclutamiento y
selección de personal de **Bausen**: perfiles de vacante, candidatos, análisis de
CV con IA, evaluaciones y psicometría, con un panel directivo de indicadores y un
portal para empresas cliente.

Proyecto Integrador — **Aplicaciones web progresivas** (10° cuatrimestre, UVT).

## Qué incluye (criterios del proyecto)

- **Sitio de Presencia** (`/`) — página pública con información del proyecto y los
  servicios desarrollados.
- **Área de administrador** (`/admin`) — panel directivo, perfiles, candidatos,
  carga de CVs y evaluaciones (barra lateral, acento naranja).
- **Área de cliente** (`/cliente`) — portal donde cada empresa revisa sus vacantes
  y aprueba a los candidatos presentados (barra superior, acento teal).
- **Módulo principal con API** — la gestión de candidatos consume un servicio REST
  (lectura y escritura) con estados de carga, error y degradación offline.
- **IA Local Bausen** — generación de perfiles de vacante y análisis de CV con IA,
  a través de un proxy que resguarda la llave del lado servidor.
- **PWA** — instalable, con service worker (Workbox), manifest e iconos; funciona
  sin conexión.

## Tecnologías

| Capa | Herramienta | Por qué |
|---|---|---|
| Framework UI | **React 18** | Componentes reutilizables, ecosistema maduro |
| Build / dev server | **Vite 5** | Arranque y recarga instantáneos (HMR), build optimizado |
| Lenguaje | **TypeScript** | Tipado estático: menos errores en tiempo de desarrollo |
| Estilos | **Tailwind CSS 3** | Sistema de diseño consistente mediante tokens |
| Ruteo | **React Router 6** | Navegación SPA entre vistas y áreas por rol |
| Iconos | **lucide-react** | Set de iconos de línea, coherente |
| Gráficas | **Recharts** | Visualización de datos (tendencias, proyecciones) |
| PWA | **vite-plugin-pwa / Workbox** | Service worker, precache y caché en tiempo de ejecución |
| API (mock) | **json-server** | Servicio REST para el módulo principal en desarrollo |
| IA | **Proxy Node → gateway Bausen** | Genera perfiles y analiza CVs (modelo qwen3.5) |

## Cómo ejecutar

```bash
npm install          # instala dependencias
cp .env.example .env # configura la llave de IA (ver abajo)
npm run dev:all      # API (:3001) + IA (:8787) + front (:5173) a la vez
```

O por separado:

```bash
npm run api          # solo el servicio REST  → http://localhost:3001
npm run ai           # solo el proxy de IA    → http://localhost:8787
npm run dev          # solo el front          → http://localhost:5173
npm run build        # build de producción (carpeta dist/, genera el service worker)
npm run preview      # sirve el build de producción (para probar la PWA instalable)
```

> **IA:** copia `.env.example` a `.env` y coloca `PROXY_API_KEY` (la llave del
> gateway de Bausen). El proxy (`server/ai.mjs`) es el único que la usa; el
> frontend nunca recibe la llave. Sin `.env`, las pantallas de IA avisan que el
> servicio no está disponible, pero el resto de la app funciona igual.

> El módulo de candidatos consume `http://localhost:3001` por defecto. Se puede
> cambiar con la variable de entorno `VITE_API_URL`. Si el servicio no responde,
> la app cae de forma controlada a los datos semilla incluidos (modo offline).

## Estructura

```
api/
  db.json            # datos del servicio REST (json-server)
public/              # iconos PWA (192 / 512 / maskable / apple-touch), favicon
src/
  components/
    AppShell.tsx     # layout del administrador (sidebar + topbar)
    ClienteShell.tsx # layout del portal de cliente (barra superior)
    PwaManager.tsx   # ciclo de vida PWA: actualizar / offline / instalar
    ui.tsx           # componentes base (Button, Card, Badge, Avatar, …)
  lib/
    api.ts           # cliente del servicio REST + tipos (DTO) + fallback offline
    useApi.ts        # hook de consumo (carga, error, origen de datos)
    nav.ts           # configuración del menú del administrador
    data.ts          # datos de ejemplo del panel (mock)
    utils.ts         # utilidades (cn, iniciales, color de avatar)
  pages/
    Presencia.tsx        # Sitio de Presencia (público)
    Dashboard.tsx        # Panel directivo: pipeline + KPIs + tendencia
    Perfiles.tsx         # Tabla de perfiles de reclutamiento
    PerfilesPendientes.tsx  # Aprobaciones del cliente
    Candidatos.tsx       # Módulo principal — consume la API (GET + PATCH)
    CargaCVs.tsx         # Carga masiva de CVs
    CarpetaPerfil.tsx    # Detalle del perfil (resumen + candidatos + timeline)
    Placeholder.tsx      # Rutas aún no construidas
    cliente/
      ClienteInicio.tsx       # Portal de cliente: resumen
      ClienteAprobaciones.tsx # Aprobar / pedir cambios (PATCH)
      ClienteCandidatos.tsx   # Candidatos presentados
  App.tsx            # definición de rutas (/, /admin, /cliente)
  main.tsx           # punto de entrada
  index.css          # tokens de diseño + estilos base
```

## Arquitectura

- **Componentes por rol:** dos *shells* (administrador y cliente) comparten el
  sistema de diseño (`components/ui.tsx`) pero presentan navegación y acento
  distintos, sobre un mismo conjunto de datos.
- **Capa de datos:** el acceso al servicio se centraliza en `lib/api.ts`
  (patrón *API client / repositorio*), con tipos de transferencia (DTO) y un
  *hook* `useApi` que expone `{ data, loading, error, source, refetch }`.
- **Offline-first:** el service worker precachea la aplicación y aplica
  *NetworkFirst* sobre la API; además `api.ts` degrada a datos semilla si no hay
  red, de modo que la interfaz nunca queda vacía.

## Sistema de diseño

- **Color:** naranja Bausen `#E8521E` (administrador) + teal `#0F766E` (cliente/datos);
  fondo `#F4F5F7`, superficie `#FFFFFF`, semáforo de estado (teal/ámbar/rosa).
- **Tipografía:** *Space Grotesk* (títulos y cifras) + *IBM Plex Sans* (cuerpo).
- **Patrón distintivo:** pipeline de contratación horizontal (panel y presencia).

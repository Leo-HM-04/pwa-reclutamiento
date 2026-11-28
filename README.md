# Bausen · Reclutamiento — PWA

Aplicación web progresiva (PWA) para la gestión del proceso de reclutamiento y
selección de personal de **Bausen**: perfiles de vacante, candidatos, análisis de
CV con IA, evaluaciones y psicometría, con un panel directivo de indicadores.

Proyecto Integrador — **Aplicaciones web progresivas** (10° cuatrimestre).

## Tecnologías

| Capa | Herramienta | Por qué |
|---|---|---|
| Framework UI | **React 18** | Componentes reutilizables, ecosistema maduro |
| Build / dev server | **Vite 5** | Arranque y recarga instantáneos (HMR), build optimizado |
| Lenguaje | **TypeScript** | Tipado estático: menos errores en tiempo de desarrollo |
| Estilos | **Tailwind CSS 3** | Sistema de diseño consistente mediante tokens |
| Ruteo | **React Router 6** | Navegación SPA entre vistas |
| Iconos | **lucide-react** | Set de iconos de línea, coherente |
| Gráficas | **Recharts** | Visualización de datos (tendencias, proyecciones) |

## Cómo ejecutar

```bash
npm install          # instala dependencias
npm run dev          # servidor de desarrollo → http://localhost:5173
npm run build        # build de producción (carpeta dist/)
npm run preview      # sirve el build de producción
```

## Estructura

```
src/
  components/
    AppShell.tsx     # layout: sidebar + topbar + contenedor
    ui.tsx           # componentes base (Button, Card, Badge, Avatar, …)
  lib/
    nav.ts           # configuración del menú de navegación
    data.ts          # datos de ejemplo del dominio (mock)
    utils.ts         # utilidades (cn, iniciales, color de avatar)
  pages/
    Dashboard.tsx        # Panel directivo: pipeline + KPIs + tendencia
    Perfiles.tsx         # Tabla de perfiles de reclutamiento
    PerfilesPendientes.tsx  # Aprobaciones del cliente
    Candidatos.tsx       # Candidatos con % de match
    CargaCVs.tsx         # Carga masiva de CVs
    CarpetaPerfil.tsx    # Detalle del perfil (resumen + candidatos + timeline)
    Placeholder.tsx      # Rutas aún no construidas
  App.tsx            # definición de rutas
  main.tsx           # punto de entrada
  index.css          # tokens de diseño + estilos base
```

## Sistema de diseño

- **Color:** naranja Bausen `#E8521E` (acción primaria) + teal `#0F766E` (datos/éxito);
  fondo `#F4F5F7`, superficie `#FFFFFF`, semáforo de estado (teal/ámbar/rosa).
- **Tipografía:** *Space Grotesk* (títulos y cifras) + *IBM Plex Sans* (cuerpo).
- **Patrón distintivo:** pipeline de contratación horizontal en el panel.

/* Datos de ejemplo (mock) — contenido del dominio de reclutamiento Bausen. */

export const pipeline = [
  { key: 'borrador', label: 'Borrador', count: 4, tone: 'zinc' },
  { key: 'pendiente', label: 'Pendiente aprob.', count: 3, tone: 'amber' },
  { key: 'busqueda', label: 'En búsqueda', count: 7, tone: 'brand' },
  { key: 'preseleccion', label: 'Preseleccionados', count: 12, tone: 'indigo' },
  { key: 'contratado', label: 'Contratados', count: 2, tone: 'teal' },
] as const

export const kpis = [
  { label: 'Procesos activos', value: '17', delta: +21, icon: 'briefcase' },
  { label: 'Candidatos totales', value: '111', delta: +38, icon: 'users' },
  { label: 'Tasa de contratación', value: '5.3%', delta: -2, icon: 'target' },
  { label: 'Días promedio a oferta', value: '18', delta: -11, icon: 'timer' },
] as const

// Serie de 12 meses + 3 de predicción
export const trend = [
  { m: 'Dic', candidatos: 6, contratados: 1, proy: null },
  { m: 'Ene', candidatos: 9, contratados: 1, proy: null },
  { m: 'Feb', candidatos: 8, contratados: 2, proy: null },
  { m: 'Mar', candidatos: 12, contratados: 1, proy: null },
  { m: 'Abr', candidatos: 14, contratados: 2, proy: null },
  { m: 'May', candidatos: 11, contratados: 1, proy: null },
  { m: 'Jun', candidatos: 18, contratados: 3, proy: null },
  { m: 'Jul', candidatos: 22, contratados: 2, proy: null },
  { m: 'Ago', candidatos: 31, contratados: 4, proy: null },
  { m: 'Sep', candidatos: 44, contratados: 3, proy: null },
  { m: 'Oct', candidatos: 38, contratados: 5, proy: 38 },
  { m: 'Nov', candidatos: 29, contratados: 3, proy: 34 },
  { m: 'Dic', candidatos: null, contratados: null, proy: 31 },
  { m: 'Ene', candidatos: null, contratados: null, proy: 36 },
  { m: 'Feb', candidatos: null, contratados: null, proy: 39 },
]

export const pendientes = [
  {
    id: 11,
    puesto: 'Jefe de Mantenimiento',
    cliente: 'Hotel Marena',
    salario: '$25k–$30k MXN',
    vacantes: 1,
    responsable: 'Jesús Pedroza',
    dias: 12,
    urgente: false,
  },
  {
    id: 12,
    puesto: 'Contador General',
    cliente: 'Grupo Altamira',
    salario: '$38k–$45k MXN',
    vacantes: 1,
    responsable: 'Jesús Pedroza',
    dias: 8,
    urgente: true,
  },
  {
    id: 13,
    puesto: 'Auxiliar Contable',
    cliente: 'Grupo Altamira',
    salario: '$16k–$19k MXN',
    vacantes: 1,
    responsable: null,
    dias: 8,
    urgente: false,
  },
]

export type EstadoCand = 'Preseleccionado' | 'En revisión' | 'Rechazado' | 'Contratado'

export const candidatosProceso = [
  { match: 92, nombre: 'Lizbeth Valdés Mendoza', estado: 'Rechazado' as EstadoCand },
  { match: 90, nombre: 'Adrián Martínez', estado: 'Rechazado' as EstadoCand },
  { match: 87, nombre: 'María Fernanda Mandujano Dávila', estado: 'Preseleccionado' as EstadoCand },
  { match: 84, nombre: 'María Fernanda Salcedo', estado: 'Preseleccionado' as EstadoCand },
  { match: 83, nombre: 'Karla Melissa Calzada Montes', estado: 'Rechazado' as EstadoCand },
  { match: 83, nombre: 'Katia Estefanía Torti Trejo', estado: 'Preseleccionado' as EstadoCand },
  { match: 81, nombre: 'Ariel Alejandro Esquivel Jurado', estado: 'En revisión' as EstadoCand },
  { match: 78, nombre: 'Rafael Zacarías Castro', estado: 'Preseleccionado' as EstadoCand },
  { match: 67, nombre: 'María Fernanda Dávila Vázquez', estado: 'Preseleccionado' as EstadoCand },
  { match: 61, nombre: 'César Gerardo Becerril Velázquez', estado: 'En revisión' as EstadoCand },
]

export const movimientos = [
  { from: 'Candidatos encontrados', to: 'Aplicación de pruebas', user: 'Diego Salas', when: '27 oct · 5:42 p.m.' },
  { from: 'En búsqueda', to: 'Candidatos encontrados', user: 'Diego Salas', when: '27 oct · 5:40 p.m.' },
  { from: 'Aprobado', to: 'En búsqueda', user: 'Diego Salas', when: '27 oct · 5:38 p.m.' },
  { from: 'Pendiente de aprobación', to: 'Aprobado', user: 'Ana Ruiz', when: '26 oct · 11:02 a.m.' },
  { from: 'Borrador', to: 'Pendiente de aprobación', user: 'Ana Ruiz', when: '25 oct · 9:14 a.m.' },
]

export const perfiles = [
  { id: 1, puesto: 'Químico de Control de Calidad', cliente: 'Farmacéutica Nova', etapa: 'Aplicación de pruebas', cands: 12, resp: 'Diego Salas', estado: 'busqueda' },
  { id: 2, puesto: 'Asesor de Ventas', cliente: 'Inmobiliaria Cedro', etapa: 'En búsqueda', cands: 8, resp: 'Jesús Pedroza', estado: 'busqueda' },
  { id: 3, puesto: 'Coordinador de RH', cliente: 'Grupo Altamira', etapa: 'Preseleccionados', cands: 15, resp: 'Ana Ruiz', estado: 'preseleccion' },
  { id: 4, puesto: 'Auxiliar Contable', cliente: 'Grupo Altamira', etapa: 'Pendiente de cliente', cands: 3, resp: 'Jesús Pedroza', estado: 'pendiente' },
  { id: 5, puesto: 'Analista de Sistemas', cliente: 'TecnoSur', etapa: 'En búsqueda', cands: 9, resp: 'Diego Salas', estado: 'busqueda' },
  { id: 6, puesto: 'Jefe de Mantenimiento', cliente: 'Hotel Marena', etapa: 'Contratado', cands: 6, resp: 'Jesús Pedroza', estado: 'contratado' },
]

export const candidatos = [
  { nombre: 'Lizbeth Valdés Mendoza', email: 'lizbeth.valdes@mail.com', puesto: 'Químico de Control de Calidad', match: 92, estado: 'Rechazado' as EstadoCand },
  { nombre: 'Adrián Martínez', email: 'adrian.martinez@mail.com', puesto: 'Asesor de Ventas', match: 90, estado: 'En revisión' as EstadoCand },
  { nombre: 'María Fernanda Mandujano', email: 'mf.mandujano@mail.com', puesto: 'Coordinador de RH', match: 87, estado: 'Preseleccionado' as EstadoCand },
  { nombre: 'Rafael Zacarías Castro', email: 'rafael.zacarias@mail.com', puesto: 'Analista de Sistemas', match: 78, estado: 'Preseleccionado' as EstadoCand },
  { nombre: 'Katia Estefanía Torti', email: 'katia.torti@mail.com', puesto: 'Químico de Control de Calidad', match: 83, estado: 'Contratado' as EstadoCand },
  { nombre: 'César Gerardo Becerril', email: 'cesar.becerril@mail.com', puesto: 'Auxiliar Contable', match: 61, estado: 'En revisión' as EstadoCand },
]

export const estadoTone: Record<EstadoCand, 'teal' | 'amber' | 'rose' | 'indigo'> = {
  Preseleccionado: 'indigo',
  'En revisión': 'amber',
  Rechazado: 'rose',
  Contratado: 'teal',
}

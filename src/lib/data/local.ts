import type {
  Categoria,
  DataProvider,
  GrupoDeOpciones,
  Imagen,
  Local,
  Producto,
  ProductoMerch,
} from './types'

/**
 * Proveedor local — la única fuente de datos de esta fase.
 *
 * Todo lo que hay acá sale del diseño aprobado y del material público de la
 * marca. Ningún precio es real: `precio` es siempre `{ estado: 'pendiente' }`.
 * Los gustos son roles genéricos (`GUSTO 01`…) hasta que llegue la carta oficial.
 */

const PENDIENTE = { estado: 'pendiente' } as const

const foto = (src: string, descripcion: string): Imagen => ({
  src,
  origen: 'publico-provisional',
  descripcion,
})

const stock = (src: string, descripcion: string): Imagen => ({
  src,
  origen: 'stock-placeholder',
  descripcion,
})

const hueco = (descripcion: string): Imagen => ({ src: null, origen: 'pendiente', descripcion })

const PANCHO_GRILL = '/assets/publico/pancho-grill.jpg'
const FACHADA = '/assets/publico/fachada-parque-rodo.jpg'

const thumbCombo = (key: string) => `/assets/publico/thumb-combo-${key}.webp`

// --- Categorías ------------------------------------------------------------

const CATEGORIAS: readonly Categoria[] = [
  {
    slug: 'panchos',
    nombre: 'Panchos',
    sub: '3 gustos a elección',
    fondo: '#1a1712',
    imagen: foto(PANCHO_GRILL, 'Pancho grill'),
  },
  {
    slug: 'combos',
    nombre: 'Combos',
    sub: 'pancho + papas + bebida',
    fondo: '#1a1712',
    imagen: foto(thumbCombo('pancho-va'), 'Combo Pancho Va'),
  },
  {
    slug: 'salchichas',
    nombre: 'Salchichas',
    sub: 'línea alemana',
    fondo: '#14110D',
    imagen: hueco('Foto real · bratwurst a la plancha'),
  },
  {
    slug: 'pollo',
    nombre: 'Pollo',
    sub: 'frito · crujiente',
    fondo: '#B4341F',
    imagen: hueco('Foto real · pollo frito Pancho Va!'),
  },
  {
    slug: 'papas',
    nombre: 'Papas',
    sub: 'solas o killer',
    fondo: '#1a1712',
    imagen: stock('/assets/stock/papas-stock.webp', 'Papas fritas'),
  },
  {
    slug: 'acompanamientos',
    nombre: 'Acomp.',
    sub: '[PENDIENTE]',
    fondo: '#14110D',
    imagen: hueco('Acompañamientos · foto real'),
  },
  {
    slug: 'bebidas',
    nombre: 'Bebidas',
    sub: 'frías',
    fondo: '#14110D',
    imagen: hueco('Bebidas · foto real'),
  },
  {
    slug: 'postres',
    nombre: 'Postres',
    sub: 'lo dulce',
    fondo: '#14110D',
    imagen: hueco('Postres · foto real'),
  },
]

// --- Productos -------------------------------------------------------------

const COMBOS: readonly [nombre: string, key: string][] = [
  ['Combo Pancho Va', 'pancho-va'],
  ['Combo Bacontres', 'bacontres'],
  ['Combo Húngara Va', 'hungara-va'],
  ['Combo Panchili', 'panchili'],
  ['Combo Pancho Bacon', 'pancho-bacon'],
  ['Combo Pancho de Soja', 'pancho-soja'],
  ['Combo Pancho Grill', 'pancho-grill'],
  ['Combo Pancho Italiano', 'pancho-italiano'],
  ['Combo Soja Grill', 'soja-grill'],
]

const producto = (p: {
  slug: string
  nombre: string
  desc: string
  categoriaSlug: string
  imagen: Imagen
  configurable?: boolean
  disponible?: boolean
}): Producto => ({
  precio: PENDIENTE,
  configurable: p.configurable ?? false,
  disponible: p.disponible ?? true,
  ...p,
})

const PRODUCTOS: readonly Producto[] = [
  producto({
    slug: 'pancho-3-gustos',
    nombre: 'Pancho · 3 gustos',
    desc: '3 gustos a elección entre miles de combinaciones',
    categoriaSlug: 'panchos',
    imagen: foto(PANCHO_GRILL, 'Pancho grill'),
    configurable: true,
  }),
  producto({
    slug: 'pancho-grill',
    nombre: 'Pancho Grill',
    desc: 'el de la foto · queso y cebolla',
    categoriaSlug: 'panchos',
    imagen: foto(PANCHO_GRILL, 'Pancho grill'),
    configurable: true,
  }),
  producto({
    slug: 'pancho-bacon',
    nombre: 'Pancho Bacon',
    desc: 'con panceta',
    categoriaSlug: 'panchos',
    imagen: foto(PANCHO_GRILL, 'Pancho grill'),
    configurable: true,
  }),
  ...COMBOS.map(([nombre, key]) =>
    producto({
      slug: `combo-${key}`,
      nombre,
      desc: 'pancho + papas + bebida 600ml',
      categoriaSlug: 'combos',
      imagen: foto(thumbCombo(key), nombre),
      configurable: true,
    }),
  ),
  producto({
    slug: 'bratwurst',
    nombre: 'Bratwurst',
    desc: 'detalle [PENDIENTE DE CONFIRMAR]',
    categoriaSlug: 'salchichas',
    imagen: hueco('Foto real · bratwurst a la plancha'),
  }),
  producto({
    slug: 'salchicha-veggie',
    nombre: 'Veggie · soja / garbanzo',
    desc: 'detalle [PENDIENTE DE CONFIRMAR]',
    categoriaSlug: 'salchichas',
    imagen: hueco('Foto real · salchicha veggie'),
    disponible: false,
  }),
  producto({
    slug: 'papas-fritas-m',
    nombre: 'Papas Fritas M',
    desc: 'acompañamiento',
    categoriaSlug: 'papas',
    imagen: stock('/assets/stock/papas-stock.webp', 'Papas fritas'),
  }),
  producto({
    slug: 'papas-xl-salsa',
    nombre: 'Papas XL + Salsa',
    desc: 'acompañamiento',
    categoriaSlug: 'papas',
    imagen: foto('/assets/publico/thumb-papas-xl-salsa.webp', 'Papas XL con salsa'),
  }),
  producto({
    slug: 'papas-killer',
    nombre: 'Papas Killer',
    desc: 'acompañamiento',
    categoriaSlug: 'papas',
    imagen: foto('/assets/publico/thumb-papas-killer.webp', 'Papas killer'),
  }),
]

const DESTACADOS_SLUGS = [
  'pancho-3-gustos',
  'combo-pancho-grill',
  'combo-bacontres',
  'combo-soja-grill',
] as const

// --- Opciones --------------------------------------------------------------

/**
 * Muestras de color de los gustos. Son placeholders de rol, no ingredientes
 * reales: cuando existan las fotos de ingrediente aislado, se reemplaza el
 * swatch por la foto sin tocar el componente.
 */
const SWATCHES = [
  '#F5C64F',
  '#B4341F',
  '#7DB643',
  '#F2A61D',
  '#F6F0E2',
  '#B4530A',
  '#9C968A',
  '#D97D2B',
] as const

/** El máximo real de gustos viene de la carta oficial. 3 es el valor observado públicamente. */
export const MAXIMO_GUSTOS = 3

const GRUPO_GUSTOS: GrupoDeOpciones = {
  id: 'gustos',
  nombre: 'GUSTOS',
  maximo: MAXIMO_GUSTOS,
  opciones: SWATCHES.map((swatch, i) => {
    const n = i + 1
    // GUSTO 07 va agotado a propósito: el estado "no disponible" es una regla de
    // producto que hay que poder ver, no sólo el estado ideal.
    const disponible = n !== 7
    return {
      id: `g${n}`,
      nombre: `GUSTO 0${n}`,
      sub: disponible ? 'A ELECCIÓN' : 'AGOTADO',
      swatch,
      disponible,
      recargo: { estado: 'sin-recargo' } as const,
    }
  }),
}

const GRUPO_EXTRAS: GrupoDeOpciones = {
  id: 'extras',
  nombre: 'EXTRAS',
  maximo: Number.POSITIVE_INFINITY,
  opciones: [1, 2].map((n) => ({
    id: `e${n}`,
    nombre: `EXTRA 0${n}`,
    sub: 'CON RECARGO',
    swatch: '#B4341F',
    disponible: true,
    recargo: PENDIENTE,
  })),
}

const BASES = [
  { id: 'clasica', nombre: 'CLÁSICA', sub: 'la de siempre' },
  { id: 'alemana', nombre: 'ALEMANA', sub: 'bratwurst' },
  { id: 'veggie', nombre: 'VEGGIE', sub: 'soja · garbanzo' },
] as const

// --- Locales ---------------------------------------------------------------

const LOCALES: readonly Local[] = [
  {
    slug: 'parque-rodo',
    nombre: 'Parque Rodó',
    direccion: 'Bvr. España 2140 bis, esq. Salterain · Montevideo',
    horarios: [
      { dias: 'Lun–Jue · Dom', hora: '12 a 00 hs' },
      { dias: 'Vie · Sáb', hora: '12 a 01 hs' },
    ],
    imagen: foto(FACHADA, 'Fachada Parque Rodó'),
    etiqueta: 'EL ORIGINAL',
  },
]

// --- Merch (PANCHOVA STORE) ------------------------------------------------

/** Los seis son mockups conceptuales. No hay catálogo de merch confirmado. */
const MERCH: readonly ProductoMerch[] = (
  [
    ['pancho-club-tee', 'Pancho Club Tee', 'REMERA', 'DROP 001', 'Mockup · remera (frente)'],
    ['hungerkiller-hoodie', 'Hungerkiller Hoodie', 'BUZO', 'DROP 001', 'Mockup · buzo Hungerkiller'],
    ['gorra-va', 'Gorra ¡VA!', 'GORRA', 'NEW', 'Mockup · gorra'],
    ['tote-no-todo-se-come', 'Tote No Todo Se Come', 'TOTE', 'NEW', 'Mockup · tote bag'],
    ['medias-panchabaseras', 'Medias Panchabaseras', 'MEDIAS', 'SOLD OUT', 'Mockup · medias'],
    ['sticker-pack-01', 'Sticker Pack 01', 'STICKERS', 'LIMITED', 'Mockup · pack de stickers'],
  ] as const
).map(([slug, nombre, categoria, badge, ph]) => ({
  slug,
  nombre,
  categoria,
  badge,
  precio: PENDIENTE,
  imagen: hueco(ph),
  disponible: badge !== 'SOLD OUT',
}))

// --- Provider --------------------------------------------------------------

const bySlug = <T extends { slug: string }>(xs: readonly T[], slug: string) =>
  xs.find((x) => x.slug === slug)

export const localProvider: DataProvider = {
  getCategorias: () => CATEGORIAS,
  getCategoria: (slug) => bySlug(CATEGORIAS, slug),
  getProductos: () => PRODUCTOS,
  getProducto: (slug) => bySlug(PRODUCTOS, slug),
  getProductosPorCategoria: (slug) => PRODUCTOS.filter((p) => p.categoriaSlug === slug),
  getDestacados: () =>
    DESTACADOS_SLUGS.map((s) => bySlug(PRODUCTOS, s)).filter((p): p is Producto => p !== undefined),
  getGrupoGustos: () => GRUPO_GUSTOS,
  getGrupoExtras: () => GRUPO_EXTRAS,
  getBases: () => BASES,
  getRelacionados: (slug) =>
    ['papas-fritas-m', 'papas-killer', 'combo-pancho-va']
      .filter((s) => s !== slug)
      .map((s) => bySlug(PRODUCTOS, s))
      .filter((p): p is Producto => p !== undefined),
  getLocales: () => LOCALES,
  getMerch: () => MERCH,
}

/**
 * Modelo de dominio — deriva de §13.4 del documento rector.
 *
 * Regla dura #1 del proyecto: nunca inventar información comercial. Por eso
 * `Precio` es una unión discriminada y no un `number`: mientras la carta oficial
 * no llegue, el único valor representable es `pendiente`, que la UI renderiza
 * como `$---`. Poner un número acá exige tener el dato confirmado.
 */
export type Precio =
  | { readonly estado: 'pendiente' }
  | { readonly estado: 'confirmado'; readonly valor: number; readonly moneda: 'UYU' }

/** Recargo de una opción. Mismo criterio que `Precio`. */
export type Recargo = { readonly estado: 'pendiente' } | { readonly estado: 'sin-recargo' }

/**
 * Procedencia de una imagen. Determina si se puede publicar y si hay que
 * reemplazarla antes de producción (§19 del documento rector).
 */
export type OrigenImagen =
  /** Fotografía real de Pancho Va! (fuente pública/oficial). Provisional hasta producción propia. */
  | 'publico-provisional'
  /** Foto de stock: NO es producto de Pancho Va!. Reemplazo obligatorio. */
  | 'stock-placeholder'
  /** Hueco de contenido: todavía no existe el asset. Se renderiza como ImageSlot. */
  | 'pendiente'

export interface Imagen {
  readonly src: string | null
  readonly origen: OrigenImagen
  /** Texto que ve el usuario si el asset todavía no existe. */
  readonly descripcion: string
}

export interface Categoria {
  readonly slug: string
  readonly nombre: string
  /** Bajada corta. `[PENDIENTE]` cuando no está confirmada. */
  readonly sub: string
  readonly imagen: Imagen
  /** Fondo de la tarjeta de categoría en la tira de la home. */
  readonly fondo: string
}

export interface Opcion {
  readonly id: string
  readonly nombre: string
  /** Etiqueta de estado: `A ELECCIÓN`, `AGOTADO`… */
  readonly sub: string
  /** Muestra de color del gusto. Placeholder hasta tener foto del ingrediente. */
  readonly swatch: string
  readonly disponible: boolean
  readonly recargo: Recargo
}

/** Grupo de opciones con su regla de selección (§13.4). */
export interface GrupoDeOpciones {
  readonly id: string
  readonly nombre: string
  readonly maximo: number
  readonly opciones: readonly Opcion[]
}

export interface Producto {
  readonly slug: string
  readonly nombre: string
  readonly desc: string
  readonly categoriaSlug: string
  readonly precio: Precio
  readonly imagen: Imagen
  /** `true` si el producto abre el configurador de gustos. */
  readonly configurable: boolean
  readonly disponible: boolean
}

export interface Local {
  readonly slug: string
  readonly nombre: string
  readonly direccion: string
  /** Horarios confirmados; `null` cuando están pendientes. */
  readonly horarios: readonly { readonly dias: string; readonly hora: string }[] | null
  readonly imagen: Imagen
  readonly etiqueta: string | null
}

export type BadgeMerch = 'DROP 001' | 'NEW' | 'LIMITED' | 'SOLD OUT'

export interface ProductoMerch {
  readonly slug: string
  readonly nombre: string
  readonly categoria: string
  readonly badge: BadgeMerch
  readonly precio: Precio
  readonly imagen: Imagen
  readonly disponible: boolean
}

/**
 * Contrato de datos. Hoy lo implementa un proveedor local; mañana Supabase.
 * La UI depende de esta interfaz, nunca de los archivos que hay detrás.
 */
export interface DataProvider {
  getCategorias(): readonly Categoria[]
  getCategoria(slug: string): Categoria | undefined
  getProductos(): readonly Producto[]
  getProducto(slug: string): Producto | undefined
  getProductosPorCategoria(slug: string): readonly Producto[]
  getDestacados(): readonly Producto[]
  getGrupoGustos(): GrupoDeOpciones
  getGrupoExtras(): GrupoDeOpciones
  getBases(): readonly { readonly id: string; readonly nombre: string; readonly sub: string }[]
  getRelacionados(slug: string): readonly Producto[]
  getLocales(): readonly Local[]
  getMerch(): readonly ProductoMerch[]
}

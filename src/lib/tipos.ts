// Tipos compartidos del Árbol ROFÉ

export type Estado = 'completado' | 'en-progreso' | 'pendiente'

export interface Link {
  etiqueta: string
  url: string
}

export interface Fruto {
  etiqueta: string
  url: string
}

export interface Hoja {
  id: string
  nombre: string
  estado: Estado
  fecha?: string
  detalle: string
  fruto?: Fruto
}

export interface Brote {
  id: string
  nombre: string
}

export interface Rama {
  id: string
  nombre: string
  prioridad: string
  estado: Estado
  progreso: number
  queEs: string
  hojas: Hoja[]
  brotes?: Brote[]
}

export interface Raiz {
  id: string
  nombre: string
  detalle: string
}

export interface Tronco {
  id: string
  nombre: string
  estado: Estado
  progreso: number
  lema: string
  queEs: string
  logros: string[]
  falta: string[]
  valor: string
  links: Link[]
}

// Tooltip flotante al pasar el mouse por un nodo del árbol
export interface TipInfo {
  titulo: string
  estado?: Estado
  sub?: string
}
export type OnTip = (e: { clientX: number; clientY: number } | null, info?: TipInfo) => void

// Nodo genérico que abre el drawer (unifica raíz/tronco/rama/hoja/fruto/brote)
export type TipoNodo = 'raiz' | 'tronco' | 'rama' | 'hoja' | 'brote'

export interface NodoDetalle {
  tipo: TipoNodo
  id: string
  titulo: string
  estado?: Estado
  progreso?: number
  fecha?: string
  queEs?: string
  logros?: string[]
  falta?: string[]
  valor?: string
  detalle?: string
  links?: Link[]
  ramaNombre?: string
}

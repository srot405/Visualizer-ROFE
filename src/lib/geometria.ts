// ============================================================================
//  GEOMETRÍA ARTESANAL DEL ÁRBOL (anatomía realista — sección 5 del brief)
//  - Ramificación en 3 niveles: primaria → secundaria → ramita terminal.
//  - Taper de Leonardo: ancho hija ≈ ancho padre / √(nº hijas), y adelgazamiento
//    continuo por contorno cerrado relleno (no strokes de ancho fijo).
//  - Root flare, curvas en S con semilla FIJA, hojas/frutos SOLO en ramitas.
//  - Todo se deriva de los datos: agregar rama/hoja no requiere tocar componentes.
// ============================================================================
import { ramas, raices } from '../data/arbol.data'
import type { Rama, Raiz, Hoja, Brote, Estado } from './tipos'

export interface P { x: number; y: number }

// lienzo de diseño (unidades internas; la cámara d3-zoom mapea a píxeles)
export const VB = { w: 1600, h: 1100 }
export const GROUND = 812
const BASE: P = { x: 800, y: GROUND }
const TRUNK: [P, P, P, P] = [BASE, { x: 828, y: 662 }, { x: 754, y: 470 }, { x: 788, y: 300 }]

// ---- utilidades ----
const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const f = (n: number) => n.toFixed(1)

function cubic(c: [P, P, P, P], t: number): P {
  const [p0, p1, p2, p3] = c
  const u = 1 - t
  const w0 = u * u * u, w1 = 3 * u * u * t, w2 = 3 * u * t * t, w3 = t * t * t
  return { x: w0 * p0.x + w1 * p1.x + w2 * p2.x + w3 * p3.x, y: w0 * p0.y + w1 * p1.y + w2 * p2.y + w3 * p3.y }
}
function cubicDeriv(c: [P, P, P, P], t: number): P {
  const [p0, p1, p2, p3] = c
  const u = 1 - t
  const a = 3 * u * u, b = 6 * u * t, cc = 3 * t * t
  return { x: a * (p1.x - p0.x) + b * (p2.x - p1.x) + cc * (p3.x - p2.x), y: a * (p1.y - p0.y) + b * (p2.y - p1.y) + cc * (p3.y - p2.y) }
}
// ángulo desde la vertical (hacia arriba) y lado de un vector de dirección
function angSide(d: P): { a: number; side: number } {
  const side = d.x >= 0 ? 1 : -1
  const a = deg(Math.atan2(Math.abs(d.x), -d.y))
  return { side, a }
}

function rng(seed: number) {
  let s = seed >>> 0
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
}
function hash(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}

// listón cónico relleno a partir de una centerline cubic
function ribbon(c: [P, P, P, P], wBase: number, wTip: number, samples: number): string {
  const left: P[] = [], right: P[] = []
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const p = cubic(c, t)
    const d = cubicDeriv(c, t)
    const len = Math.hypot(d.x, d.y) || 1
    const nx = -d.y / len, ny = d.x / len
    const w = lerp(wBase, wTip, Math.pow(t, 0.7)) / 2
    left.push({ x: p.x + nx * w, y: p.y + ny * w })
    right.push({ x: p.x - nx * w, y: p.y - ny * w })
  }
  const fwd = left.map((p, i) => `${i === 0 ? 'M' : 'L'} ${f(p.x)} ${f(p.y)}`).join(' ')
  const back = right.reverse().map((p) => `L ${f(p.x)} ${f(p.y)}`).join(' ')
  return `${fwd} ${back} Z`
}
const cubicPath = (c: [P, P, P, P]) => `M ${f(c[0].x)} ${f(c[0].y)} C ${f(c[1].x)} ${f(c[1].y)}, ${f(c[2].x)} ${f(c[2].y)}, ${f(c[3].x)} ${f(c[3].y)}`

// ---- tipos de salida ----
export interface Limb { outline: string; center: string; base: P; tip: P; depth: 0 | 1 | 2 | 3 }
export interface Blob { x: number; y: number; r: number; layer: 0 | 1 | 2 }
export interface HojaGeo { hoja: Hoja; x: number; y: number; r: number; ang: number; ramaId: string }
export interface BroteGeo { brote: Brote; x: number; y: number }
export interface RamaGeo {
  rama: Rama; side: number
  limbs: Limb[]
  hojas: HojaGeo[]
  brotes: BroteGeo[]
  follaje: Blob[]
  attach: P
  canopy: P
  label: { x: number; y: number; anchor: 'start' | 'end' }
}
export interface RaizGeo { raiz: Raiz; outline: string; center: string; tip: P }
export interface ArbolGeo {
  trunk: Limb
  crown: Blob[]
  ramas: RamaGeo[]
  raices: RaizGeo[]
  ground: number
  ring: { cx: number; cy: number; r: number }
  registro: Record<string, P>
}

// construye un limbo desde una base + ángulo(desde vertical) + lado
function limbFrom(base: P, angV: number, side: number, L: number, wBase: number, wTip: number, curl: number, depth: 0 | 1 | 2 | 3, rnd: () => number) {
  const dir = (a: number): P => ({ x: side * Math.sin(rad(a)), y: -Math.cos(rad(a)) })
  const jit = (rnd() - 0.5)
  const aStart = angV + jit * 5
  const aEnd = Math.max(5, angV - curl + jit * 4) // la punta curva hacia la vertical (busca luz)
  const E: P = { x: base.x + dir(angV).x * L, y: base.y + dir(angV).y * L }
  const c: [P, P, P, P] = [
    base,
    { x: base.x + dir(aStart + 8).x * L * 0.42, y: base.y + dir(aStart + 8).y * L * 0.42 },
    { x: E.x - dir(aEnd).x * L * 0.36, y: E.y - dir(aEnd).y * L * 0.36 },
    E,
  ]
  const dTip = cubicDeriv(c, 1)
  return {
    ctrls: c,
    limb: { outline: ribbon(c, wBase, wTip, Math.max(10, Math.round(L / 12))), center: cubicPath(c), base, tip: E, depth } as Limb,
    tipAngDeg: deg(Math.atan2(dTip.y, dTip.x)),
  }
}

function distribuir(total: number, parts: number): number[] {
  const base = Math.floor(total / parts), r = total % parts
  return Array.from({ length: parts }, (_, i) => base + (i < r ? 1 : 0))
}

function pushFollaje(arr: Blob[], x: number, y: number, r: number, rnd: () => number) {
  const capas: (0 | 1 | 2)[] = [0, 0, 1, 2]
  for (const layer of capas) {
    const jx = (rnd() - 0.5) * r * 1.4
    const jy = (rnd() - 0.5) * r * 1.0 - r * 0.15
    const rr = r * (layer === 0 ? 1.15 : layer === 1 ? 0.85 : 0.55) * (0.8 + 0.4 * rnd())
    arr.push({ x: x + jx, y: y + jy, r: rr, layer })
  }
}

function construirRama(rama: Rama, i: number, n: number): RamaGeo {
  const rnd = rng(hash(rama.id))
  const tt = n > 1 ? i / (n - 1) : 0
  const tAttach = lerp(0.30, 0.95, tt) + (rnd() - 0.5) * 0.02
  const A = cubic(TRUNK, tAttach)
  const side = i % 2 === 0 ? -1 : 1
  const angV = lerp(55, 30, tt)                 // baja = más horizontal
  const L = lerp(360, 175, tt) * (0.9 + 0.2 * rnd())
  const wBase = lerp(50, 18, tt)
  const pend = rama.estado === 'pendiente'

  const nHojas = rama.hojas.length
  const nBrotes = rama.brotes?.length ?? 0
  const slots = Math.max(1, nHojas || nBrotes)

  const prim = limbFrom(A, angV, side, L, wBase, wBase * 0.52, 16, 1, rnd)
  const limbs: Limb[] = [prim.limb]
  const follaje: Blob[] = []
  const leafSlots: { x: number; y: number; ang: number }[] = []
  const broteSlots: { x: number; y: number }[] = []

  const nSec = Math.min(3, Math.max(1, Math.round(Math.sqrt(slots))))
  const grupos = distribuir(slots, nSec)
  const wSec = (wBase * 0.52) / Math.sqrt(nSec) * 1.35

  for (let s = 0; s < nSec; s++) {
    const tS = lerp(0.5, 0.94, nSec > 1 ? s / (nSec - 1) : 0.62)
    const Bs = cubic(prim.ctrls, tS)
    const pd = angSide(cubicDeriv(prim.ctrls, tS))
    const dev = lerp(-28, 32, nSec > 1 ? s / (nSec - 1) : 0.5) + (rnd() - 0.5) * 10
    const secAngV = Math.max(8, pd.a + dev)
    const Ls = L * lerp(0.52, 0.36, tt) * (0.85 + 0.3 * rnd())
    const sec = limbFrom(Bs, secAngV, pd.side, Ls, wSec, wSec * 0.5, 14, 2, rnd)
    limbs.push(sec.limb)

    const tw = grupos[s]
    const wTw = (wSec * 0.5) / Math.sqrt(Math.max(1, tw)) * 1.5
    for (let k = 0; k < tw; k++) {
      const tT = lerp(0.5, 0.97, tw > 1 ? k / (tw - 1) : 0.72)
      const Bt = cubic(sec.ctrls, tT)
      const sd = angSide(cubicDeriv(sec.ctrls, tT))
      const devT = lerp(-24, 24, tw > 1 ? k / (tw - 1) : 0.5) + (rnd() - 0.5) * 14
      const twAngV = Math.max(4, sd.a + devT)
      const Lt = lerp(66, 44, tt) * (0.8 + 0.4 * rnd())
      const twig = limbFrom(Bt, twAngV, sd.side, Lt, Math.max(4, wTw), 1.6, 10, 3, rnd)
      limbs.push(twig.limb)
      const tip = twig.limb.tip
      if (nHojas > 0) leafSlots.push({ x: tip.x, y: tip.y, ang: twig.tipAngDeg })
      else broteSlots.push({ x: tip.x, y: tip.y })
      if (!pend) pushFollaje(follaje, tip.x, tip.y, lerp(30, 21, tt), rnd)
    }
  }

  // relleno de racimo extra para copas frondosas (hecho/en-progreso)
  if (!pend && nHojas >= 3) {
    for (let e = 0; e < 3; e++) {
      const src = leafSlots[Math.floor(rnd() * leafSlots.length)] ?? { x: prim.limb.tip.x, y: prim.limb.tip.y }
      pushFollaje(follaje, src.x + (rnd() - 0.5) * 40, src.y + (rnd() - 0.5) * 30, lerp(28, 20, tt), rnd)
    }
  }

  const hojas: HojaGeo[] = rama.hojas.map((h, m) => {
    const sl = leafSlots[m] ?? { x: prim.limb.tip.x, y: prim.limb.tip.y, ang: -90 }
    return { hoja: h, x: sl.x, y: sl.y, ang: sl.ang, r: lerp(16, 12, tt) + (h.estado === 'completado' ? 2 : 0), ramaId: rama.id }
  })
  const brotes: BroteGeo[] = (rama.brotes ?? []).map((b, m) => {
    const sl = broteSlots[m] ?? { x: prim.limb.tip.x, y: prim.limb.tip.y }
    return { brote: b, x: sl.x, y: sl.y }
  })

  const pts = [...leafSlots, ...broteSlots]
  const canopy = pts.length
    ? { x: pts.reduce((a, p) => a + p.x, 0) / pts.length, y: pts.reduce((a, p) => a + p.y, 0) / pts.length }
    : prim.limb.tip
  const label = { x: canopy.x + side * 18, y: canopy.y - lerp(90, 60, tt), anchor: (side === 1 ? 'start' : 'end') as 'start' | 'end' }

  return { rama, side, limbs, hojas, brotes, follaje, attach: A, canopy, label }
}

function construirRaices(): RaizGeo[] {
  const n = raices.length
  return raices.map((rz, j) => {
    const t = n > 1 ? j / (n - 1) : 0.5
    const dv = lerp(150, 30, t)
    const L = lerp(210, 150, Math.abs(t - 0.5) * 2)
    const dir = (d: number): P => ({ x: Math.cos(rad(d)), y: Math.sin(rad(d)) })
    const A: P = { x: BASE.x + (t - 0.5) * 78, y: GROUND - 4 }
    const E: P = { x: A.x + dir(dv).x * L, y: A.y + Math.abs(dir(dv).y) * L }
    const c: [P, P, P, P] = [A, { x: A.x + dir(dv - 8).x * L * 0.4, y: A.y + Math.abs(dir(dv - 8).y) * L * 0.4 }, { x: E.x - dir(dv).x * L * 0.3, y: E.y - Math.abs(dir(dv).y) * L * 0.3 }, E]
    return { raiz: rz, outline: ribbon(c, 34, 3, 18), center: cubicPath(c), tip: E }
  })
}

function construirCrown(): Blob[] {
  const rnd = rng(hash('crown'))
  const arr: Blob[] = []
  const top = TRUNK[3]
  for (let i = 0; i < 5; i++) pushFollaje(arr, top.x + (rnd() - 0.5) * 90, top.y - 20 + (rnd() - 0.5) * 60, 30, rnd)
  return arr
}

export function construirArbol(): ArbolGeo {
  const trunk: Limb = { outline: ribbon(TRUNK, 116, 26, 34), center: cubicPath(TRUNK), base: BASE, tip: TRUNK[3], depth: 0 }
  const n = ramas.length
  const ramasGeo = ramas.map((r, i) => construirRama(r, i, n))
  const ringPt = cubic(TRUNK, 0.17)
  const ring = { cx: ringPt.x, cy: ringPt.y, r: 60 }
  const raicesGeo = construirRaices()

  const registro: Record<string, P> = {}
  ramasGeo.forEach((rg) => {
    registro[rg.rama.id] = rg.canopy
    rg.hojas.forEach((h) => (registro[h.hoja.id] = { x: h.x, y: h.y }))
    rg.brotes.forEach((b) => (registro[b.brote.id] = { x: b.x, y: b.y }))
  })
  registro['bd-central'] = { x: ring.cx, y: ring.cy }
  registro['tronco'] = { x: ring.cx, y: ring.cy }
  registro['raices'] = { x: BASE.x, y: GROUND + 90 }
  raicesGeo.forEach((r) => (registro[r.raiz.id] = r.tip))

  return { trunk, crown: construirCrown(), ramas: ramasGeo, raices: raicesGeo, ground: GROUND, ring, registro }
}

// ---- helpers de estado ----
export const colorEstado: Record<Estado, string> = {
  completado: 'var(--color-hecho)',
  'en-progreso': 'var(--color-curso)',
  pendiente: 'var(--color-pend)',
}

export function progresoGlobal(): number {
  let suma = 70 * 3, peso = 3
  ramas.forEach((r) => { const w = Math.max(1, r.hojas.length); suma += r.progreso * w; peso += w })
  return Math.round(suma / peso)
}

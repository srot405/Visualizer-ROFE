import { createContext, useContext } from 'react'

// Contexto de animación: `instant` desactiva delays (skip de la intro o reduced-motion).
export interface AnimState { instant: boolean }
export const AnimCtx = createContext<AnimState>({ instant: false })
export const useAnim = () => useContext(AnimCtx)

// Tiempos de la secuencia de crecimiento (segundos). Un solo lugar para afinarlos.
export const T = {
  root: (j: number) => 0.15 + j * 0.08,
  trunk: 0.85,
  ring: 1.65,
  branch: (i: number) => 1.95 + i * 0.13,
  leaf: (i: number, k: number) => 1.95 + i * 0.13 + 0.5 + k * 0.04,
  kpi: 2.5,
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

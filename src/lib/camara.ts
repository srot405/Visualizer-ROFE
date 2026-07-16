// ============================================================================
//  CÁMARA — d3-zoom sobre <g id="mundo"> (sección 7.0 del brief)
//  Zoom libre (rueda/drag/pinch) + foco cinematográfico al click que centra el
//  nodo en el área visible JUNTO al drawer, y retorno a la vista previa.
//  La cámara transforma UN solo <g>; nunca hay re-render de React por frame.
// ============================================================================
import { select } from 'd3-selection'
import { zoom, zoomIdentity, zoomTransform, type ZoomTransform } from 'd3-zoom'
import 'd3-transition' // habilita selection.transition() para animar la cámara

export interface P { x: number; y: number }

export interface Camara {
  reset(animar?: boolean): void
  focoEn(pt: P, opts?: { scale?: number; padRight?: number }): void
  volver(): void
  zoomBy(factor: number): void
  destroy(): void
}

export function crearCamara(
  svgEl: SVGSVGElement,
  worldEl: SVGGElement,
  box: { w: number; h: number },
  onMover?: (activo: boolean) => void,
): Camara {
  const sel = select(svgEl) as any

  const fitK = (() => {
    const r = svgEl.getBoundingClientRect()
    return Math.min(r.width / box.w, r.height / box.h) * 0.92 || 0.5
  })()

  const z = zoom<SVGSVGElement, unknown>()
    .scaleExtent([fitK * 0.7, Math.max(fitK * 10, 8)])
    .translateExtent([[-box.w * 0.35, -box.h * 0.55], [box.w * 1.35, box.h * 1.25]])
    .on('start', () => onMover?.(true))
    .on('zoom', (e: any) => { worldEl.setAttribute('transform', e.transform.toString()) })
    .on('end', () => onMover?.(false)) as any

  sel.call(z)
  // desactiva el doble-click-zoom por defecto de d3 sobre nodos; lo manejamos aparte
  sel.on('dblclick.zoom', null)

  function fit(): ZoomTransform {
    const r = svgEl.getBoundingClientRect()
    const k = Math.min(r.width / box.w, r.height / box.h) * 0.92 || fitK
    const tx = (r.width - box.w * k) / 2
    const ty = (r.height - box.h * k) / 2
    return zoomIdentity.translate(tx, ty).scale(k)
  }

  let previo: ZoomTransform | null = null

  return {
    reset(animar = true) {
      const T = fit()
      if (animar) sel.transition().duration(700).call(z.transform, T)
      else sel.call(z.transform, T)
      previo = null
    },
    focoEn(pt, opts) {
      const r = svgEl.getBoundingClientRect()
      const k = fitK * (opts?.scale ?? 2.5)
      const padRight = opts?.padRight ?? 0
      const sx = (r.width - padRight) / 2
      const sy = r.height / 2
      const T = zoomIdentity.translate(sx - pt.x * k, sy - pt.y * k).scale(k)
      previo = zoomTransform(svgEl)
      sel.transition().duration(820).call(z.transform, T)
    },
    volver() {
      if (previo) { sel.transition().duration(680).call(z.transform, previo); previo = null }
    },
    zoomBy(factor) { sel.transition().duration(240).call(z.scaleBy, factor) },
    destroy() { sel.on('.zoom', null) },
  }
}

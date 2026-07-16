import { useCallback, useMemo, useRef, useState, useLayoutEffect } from 'react'
import { motion } from 'framer-motion'
import { construirArbol, colorEstado, VB, GROUND } from '../lib/geometria'
import { tronco as troncoData, raices as raicesData } from '../data/arbol.data'
import { detTronco, detRama, detHoja, detRaiz, detBrote } from '../lib/detalle'
import { crearCamara, type Camara } from '../lib/camara'
import type { NodoDetalle, Estado, TipInfo } from '../lib/tipos'
import Defs from './Defs'
import Raices from './Raices'
import Tronco from './Tronco'
import Rama from './Rama'

export type Filtro = 'todo' | 'completado' | 'en-progreso' | 'pendiente'

interface Props {
  filtro: Filtro
  foco: string | null
  onSelect: (n: NodoDetalle) => void
  onFruto: (url: string) => void
  onReady: (camara: Camara, registro: Record<string, { x: number; y: number }>) => void
}

const FOCO_NO_ARBOL = new Set(['timeline', 'roles', 'ahorro', 'ia'])

const ESTADO_TIP: Record<Estado, string> = {
  completado: '✓ Completado',
  'en-progreso': '● En construcción',
  pendiente: '○ Pendiente',
}

export default function Arbol({ filtro, foco, onSelect, onFruto, onReady }: Props) {
  const geo = useMemo(() => construirArbol(), [])
  const svgRef = useRef<SVGSVGElement>(null)
  const worldRef = useRef<SVGGElement>(null)
  const camRef = useRef<Camara | null>(null)
  const [hover, setHover] = useState<string | null>(null)
  const [swayPaused, setSwayPaused] = useState(false)
  const [tip, setTip] = useState<TipInfo | null>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const tipPos = useRef({ x: 0, y: 0 })

  // posición por DOM directo: el mousemove no re-renderiza el árbol
  const colocarTip = (el: HTMLElement, x: number, y: number) => {
    el.style.left = x + 'px'
    el.style.top = y + 'px'
    el.style.transform = x > window.innerWidth - 320 ? 'translate(calc(-100% - 14px), 20px)' : 'translate(14px, 20px)'
  }
  const onTip = useCallback((e: { clientX: number; clientY: number } | null, info?: TipInfo) => {
    if (!e || !info) { setTip(null); return }
    tipPos.current = { x: e.clientX, y: e.clientY }
    if (tipRef.current) colocarTip(tipRef.current, e.clientX, e.clientY)
    setTip((cur) => (cur && cur.titulo === info.titulo && cur.sub === info.sub && cur.estado === info.estado ? cur : info))
  }, [])

  const hojaARama = useMemo(() => {
    const m: Record<string, string> = {}
    geo.ramas.forEach((rg) => rg.hojas.forEach((h) => (m[h.hoja.id] = rg.rama.id)))
    return m
  }, [geo])

  useLayoutEffect(() => {
    if (!svgRef.current || !worldRef.current) return
    const cam = crearCamara(svgRef.current, worldRef.current, VB, (activo) => setSwayPaused(activo))
    camRef.current = cam
    cam.reset(false)
    onReady(cam, geo.registro)
    const onResize = () => cam.reset(false)
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('resize', onResize); cam.destroy() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const focoRama = foco ? (foco === 'bd-central' ? 'tronco' : hojaARama[foco] ?? foco) : null
  const focoEnArbol = foco != null && !FOCO_NO_ARBOL.has(foco)

  const leafDim = (estado: Estado) => (filtro === 'todo' || filtro === estado ? 1 : 0.1)
  const ramaTieneEstado = (idx: number) => {
    const rg = geo.ramas[idx]
    if (filtro === 'todo') return true
    if (filtro === 'pendiente' && rg.brotes.length > 0) return true
    return rg.hojas.some((h) => h.hoja.estado === filtro) || rg.rama.estado === filtro
  }
  const dimRama = (idx: number) => {
    const rg = geo.ramas[idx]
    let d = 1
    if (!ramaTieneEstado(idx)) d *= 0.24
    if (hover && hover !== rg.rama.id) d *= 0.45
    if (focoEnArbol && focoRama !== rg.rama.id) d *= 0.2
    return d
  }
  const dimTronco = () => {
    let d = 1
    if (filtro !== 'todo' && filtro !== 'en-progreso') d *= 0.35
    if (hover && hover !== 'tronco') d *= 0.55
    if (focoEnArbol && focoRama !== 'tronco') d *= 0.22
    return d
  }
  const dimRaices = () => {
    let d = 1
    if (filtro !== 'todo') d *= 0.3
    if (focoEnArbol && foco !== 'raices') d *= 0.22
    return d
  }

  return (
    <>
    <svg ref={svgRef} className="w-full h-full block" style={{ touchAction: 'none' }}>
      <Defs />
      <g ref={worldRef}>
        {/* sombra proyectada + suelo */}
        <ellipse cx={VB.w / 2} cy={GROUND + 26} rx={430} ry={44} fill="#000" opacity={0.34} filter="url(#sombraArbol)" />
        <ellipse cx={VB.w / 2} cy={GROUND} rx={560} ry={80} fill="url(#sueloGrad)" />
        <path d={`M 180 ${GROUND} Q ${VB.w / 2} ${GROUND - 26} ${VB.w - 180} ${GROUND}`} fill="none" stroke="#2f4a37" strokeOpacity={0.5} strokeWidth={2} />

        {/* raíces */}
        <Raices raices={geo.raices} dim={dimRaices()} onSelect={(id) => onSelect(detRaiz(raicesData.find((r) => r.id === id)!))} onTip={onTip} />

        {/* tronco */}
        <Tronco limb={geo.trunk} ring={geo.ring} progreso={troncoData.progreso} dim={dimTronco()} onSelect={() => onSelect(detTronco(troncoData))}
          onTip={onTip} tip={{ titulo: troncoData.nombre, estado: troncoData.estado, sub: `${troncoData.progreso}% construida · clic para ver logros y pendientes` }} />

        {/* corona central */}
        <g style={{ pointerEvents: 'none' }}>
          {geo.crown.map((b, i) => (
            <motion.circle key={i} cx={b.x} cy={b.y} r={b.r} fill="url(#folDone)" opacity={b.layer === 2 ? 0.95 : b.layer === 1 ? 0.8 : 0.5}
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.3 + i * 0.03, type: 'spring', stiffness: 120, damping: 16 }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
          ))}
        </g>

        {/* ramas */}
        {geo.ramas.map((rg, i) => (
          <Rama key={rg.rama.id} geo={rg} index={i} dim={dimRama(i)} swayPaused={swayPaused} leafDim={leafDim}
            onSelectRama={() => onSelect(detRama(rg.rama))}
            onSelectHoja={(k) => onSelect(detHoja(rg.hojas[k].hoja, rg.rama.nombre))}
            onSelectBrote={(b) => onSelect(detBrote(b, rg.rama.nombre))}
            onFruto={onFruto} onHover={setHover} onTip={onTip} />
        ))}

        {/* etiquetas de rama (también clickeables: son el blanco natural) */}
        {geo.ramas.map((rg, i) => {
          const activo = (!focoEnArbol || focoRama === rg.rama.id) && (!hover || hover === rg.rama.id) && ramaTieneEstado(i)
          const hechas = rg.rama.hojas.filter((h) => h.estado === 'completado').length
          const tipLabel = (e: React.MouseEvent) => onTip(e, {
            titulo: rg.rama.nombre, estado: rg.rama.estado,
            sub: `${rg.rama.progreso}% de avance · ${hechas}/${rg.rama.hojas.length || '—'} procesos hechos · clic para ver el frente`,
          })
          return (
            <motion.text key={'lab-' + rg.rama.id} x={rg.label.x} y={rg.label.y} textAnchor={rg.label.anchor}
              fontSize={16} fontWeight={600} fill={activo ? 'var(--color-tinta)' : 'var(--color-tinta-faint)'}
              style={{ paintOrder: 'stroke', cursor: 'pointer' }} stroke="var(--color-noche-900)" strokeWidth={4} strokeOpacity={0.92}
              initial={{ opacity: 0 }} animate={{ opacity: activo ? 1 : 0.35 }} transition={{ delay: 2.6 + i * 0.05, duration: 0.5 }}
              onClick={(e) => { e.stopPropagation(); onTip(null); onSelect(detRama(rg.rama)) }}
              onMouseEnter={(e) => { setHover(rg.rama.id); tipLabel(e) }} onMouseMove={tipLabel}
              onMouseLeave={() => { setHover(null); onTip(null) }}>
              {rg.rama.nombre}
              <tspan dx="8" fontSize={12} fill={colorEstado[rg.rama.estado]} fontWeight={700}>{rg.rama.progreso}%</tspan>
            </motion.text>
          )
        })}
      </g>
    </svg>

    {/* tooltip flotante: dice qué es cada cosa antes de hacer clic */}
    {tip && (
      <div ref={tipRef} className="fixed z-50 pointer-events-none" style={{
        left: tipPos.current.x, top: tipPos.current.y,
        transform: tipPos.current.x > window.innerWidth - 320 ? 'translate(calc(-100% - 14px), 20px)' : 'translate(14px, 20px)',
      }}>
        <div className="max-w-[280px] rounded-xl border border-[var(--color-linea)] bg-[var(--color-noche-800)]/95 backdrop-blur px-3.5 py-2.5 shadow-2xl">
          <p className="text-[13px] font-semibold text-[var(--color-tinta)] leading-snug">{tip.titulo}</p>
          {tip.estado && (
            <p className="text-[11px] font-semibold mt-0.5" style={{ color: colorEstado[tip.estado] }}>{ESTADO_TIP[tip.estado]}</p>
          )}
          <p className="text-[10.5px] text-[var(--color-tinta-faint)] mt-1">{tip.sub ?? 'Clic para ver el detalle'}</p>
        </div>
      </div>
    )}
    </>
  )
}

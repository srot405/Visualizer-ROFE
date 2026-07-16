import { motion } from 'framer-motion'
import { useAnim, T } from '../lib/anim'
import type { RamaGeo } from '../lib/geometria'
import type { Estado, Brote, OnTip } from '../lib/tipos'
import Hoja from './Hoja'
import Fruto from './Fruto'

interface Props {
  geo: RamaGeo
  index: number
  dim: number
  swayPaused: boolean
  leafDim: (estado: Estado) => number
  onSelectRama: () => void
  onSelectHoja: (leafIndex: number) => void
  onSelectBrote: (b: Brote) => void
  onFruto: (url: string) => void
  onHover: (id: string | null) => void
  onTip: OnTip
}

export default function Rama({ geo, index, dim, swayPaused, leafDim, onSelectRama, onSelectHoja, onSelectBrote, onFruto, onHover, onTip }: Props) {
  const { instant } = useAnim()
  const { rama, attach, limbs, hojas, brotes, follaje } = geo
  const growthDelay = instant ? 0 : T.branch(index)
  const origin = { transformBox: 'view-box' as const, transformOrigin: `${attach.x}px ${attach.y}px` }
  const pend = rama.estado === 'pendiente'
  const folGrad = rama.estado === 'completado' ? 'url(#folDone)' : 'url(#folCurso)'

  const capa = (layer: 0 | 1 | 2) => follaje.filter((b) => b.layer === layer)

  const hechas = rama.hojas.filter((h) => h.estado === 'completado').length
  const tipRama = (e: React.MouseEvent) =>
    onTip(e, {
      titulo: rama.nombre,
      estado: rama.estado,
      sub: `${rama.progreso}% de avance · ${hechas}/${rama.hojas.length || '—'} procesos hechos · clic para ver el frente`,
    })
  const tipBrote = (e: React.MouseEvent, nombre: string) =>
    onTip(e, { titulo: nombre, estado: 'pendiente', sub: 'Departamento futuro (será una rama nueva) · clic para ver' })

  return (
    <motion.g
      style={origin}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: dim }}
      transition={{ scale: { type: 'spring', stiffness: 120, damping: 18, delay: growthDelay }, opacity: { duration: 0.5, delay: growthDelay } }}
      onMouseEnter={() => onHover(rama.id)}
      onMouseLeave={() => onHover(null)}
    >
      <motion.g
        style={origin}
        animate={instant || swayPaused ? { rotate: 0 } : { rotate: [-1.0, 1.0, -1.0] }}
        transition={instant || swayPaused ? { duration: 0.3 } : { duration: 6 + (index % 4), repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
      >
        {/* corteza (todas las secciones), con textura y luz */}
        <g filter="url(#barkTex)" style={{ cursor: 'pointer' }}
          onClick={(e) => { e.stopPropagation(); onTip(null); onSelectRama() }}
          onMouseEnter={tipRama} onMouseMove={tipRama} onMouseLeave={() => onTip(null)}>
          {limbs.map((l, i) => (
            <path key={i} d={l.outline} fill="url(#barkGrad)" fillOpacity={pend ? 0.5 : 1}
              stroke="#2c1c11" strokeOpacity={pend ? 0.35 : 0.45} strokeWidth={0.6} strokeDasharray={pend ? '5 4' : undefined} />
          ))}
        </g>

        {/* follaje en 3 capas de profundidad */}
        {!pend && (
          <g style={{ pointerEvents: 'none' }}>
            {capa(0).map((b, i) => <circle key={'a' + i} cx={b.x} cy={b.y} r={b.r} fill={folGrad} opacity={0.5} />)}
            {capa(1).map((b, i) => <circle key={'b' + i} cx={b.x} cy={b.y} r={b.r} fill={folGrad} opacity={0.82} />)}
            {capa(2).map((b, i) => <circle key={'c' + i} cx={b.x} cy={b.y} r={b.r} fill={folGrad} opacity={0.98} />)}
          </g>
        )}

        {/* brotes (yemas de departamentos futuros) */}
        {brotes.map((b, k) => (
          <motion.g key={b.brote.id} style={{ cursor: 'pointer', transformBox: 'fill-box', transformOrigin: 'center' }}
            initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ scale: 1.3 }}
            transition={{ type: 'spring', stiffness: 220, damping: 12, delay: instant ? 0 : growthDelay + 0.4 + k * 0.06 }}
            onClick={(e) => { e.stopPropagation(); onTip(null); onSelectBrote(b.brote) }}
            onMouseEnter={(e) => tipBrote(e, b.brote.nombre)} onMouseMove={(e) => tipBrote(e, b.brote.nombre)} onMouseLeave={() => onTip(null)}>
            <circle cx={b.x} cy={b.y} r={18} fill="transparent" />
            <circle cx={b.x} cy={b.y} r={5} fill="none" stroke="var(--color-curso)" strokeWidth={2} strokeDasharray="3 3" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
            <circle cx={b.x} cy={b.y} r={2} fill="var(--color-curso)" />
          </motion.g>
        ))}

        {/* hojas (nodos de datos, solo en ramitas terminales) */}
        {hojas.map((h, k) => (
          <Hoja key={h.hoja.id} geo={h} ramaIndex={index} leafIndex={k}
            dim={leafDim(h.hoja.estado)} onSelect={() => onSelectHoja(k)} onTip={onTip} />
        ))}

        {/* frutos (entregables públicos vivos) */}
        {hojas.map((h, k) => h.hoja.fruto && h.hoja.fruto.url.indexOf('[EDITAR') === -1 ? (
          <Fruto key={'f' + h.hoja.id} x={h.x} y={h.y} delay={T.leaf(index, k) + 0.35}
            etiqueta={`${h.hoja.fruto.etiqueta} — ${h.hoja.nombre}`} onClick={() => onFruto(h.hoja.fruto!.url)} onTip={onTip} />
        ) : null)}
      </motion.g>
    </motion.g>
  )
}

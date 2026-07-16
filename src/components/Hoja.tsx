import { motion } from 'framer-motion'
import { useAnim, T } from '../lib/anim'
import { hojaPath, venaPath } from '../lib/formas'
import { colorEstado } from '../lib/geometria'
import type { HojaGeo } from '../lib/geometria'
import type { OnTip } from '../lib/tipos'

interface Props {
  geo: HojaGeo
  ramaIndex: number
  leafIndex: number
  onSelect: () => void
  onTip: OnTip
  dim: number
}

const SUB_ESTADO = {
  completado: 'Clic para ver qué se hizo',
  'en-progreso': 'Clic para ver el avance',
  pendiente: 'Clic para ver qué se planea',
}

export default function Hoja({ geo, ramaIndex, leafIndex, onSelect, onTip, dim }: Props) {
  const { instant } = useAnim()
  const { hoja, x, y, r, ang } = geo
  const color = colorEstado[hoja.estado]
  const delay = instant ? 0 : T.leaf(ramaIndex, leafIndex)
  const enCurso = hoja.estado === 'en-progreso'
  const pend = hoja.estado === 'pendiente'

  const tip = (e: React.MouseEvent) =>
    onTip(e, {
      titulo: hoja.nombre,
      estado: hoja.estado,
      sub: hoja.fecha ? `Terminado el ${hoja.fecha} · clic para ver el detalle` : SUB_ESTADO[hoja.estado],
    })

  return (
    <motion.g
      style={{ transformBox: 'fill-box', transformOrigin: 'center', cursor: 'pointer' }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: dim }}
      whileHover={{ scale: 1.22 }}
      transition={{ scale: { type: 'spring', stiffness: 260, damping: 14, delay }, opacity: { duration: 0.4, delay } }}
      onClick={(e) => { e.stopPropagation(); onTip(null); onSelect() }}
      onMouseEnter={tip} onMouseMove={tip} onMouseLeave={() => onTip(null)}
      role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onSelect() }}
    >
      <circle cx={x} cy={y} r={r + 14} fill="transparent" />
      {pend ? (
        <g>
          <circle cx={x} cy={y} r={r * 0.5} fill="none" stroke={color} strokeWidth={2} strokeDasharray="3 3" opacity={0.9} />
          <circle cx={x} cy={y} r={2} fill={color} opacity={0.75} />
        </g>
      ) : (
        <g className={enCurso ? '' : 'glow-hecho'}>
          <motion.path
            d={hojaPath(x, y, r, ang)} fill={color} fillOpacity={enCurso ? 0.92 : 0.96} stroke="#04120c" strokeOpacity={0.25} strokeWidth={0.8}
            animate={enCurso && !instant ? { fillOpacity: [0.55, 1, 0.55] } : undefined}
            transition={enCurso && !instant ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay } : undefined}
          />
          <path d={venaPath(x, y, r, ang)} stroke="#04120c" strokeOpacity={0.32} strokeWidth={0.9} fill="none" />
        </g>
      )}
    </motion.g>
  )
}

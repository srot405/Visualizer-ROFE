import { motion } from 'framer-motion'
import { useAnim, T } from '../lib/anim'
import type { Limb } from '../lib/geometria'
import { GROUND } from '../lib/geometria'
import type { TipInfo, OnTip } from '../lib/tipos'

interface Props {
  limb: Limb
  ring: { cx: number; cy: number; r: number }
  progreso: number
  dim: number
  onSelect: () => void
  tip: TipInfo
  onTip: OnTip
}

export default function Tronco({ limb, ring, progreso, dim, onSelect, tip, onTip }: Props) {
  const { instant } = useAnim()
  const base = limb.base
  const circ = 2 * Math.PI * ring.r
  const origin = { transformBox: 'view-box' as const, transformOrigin: `${base.x}px ${base.y}px` }
  const bx = base.x, g = GROUND
  const mostrarTip = (e: React.MouseEvent) => onTip(e, tip)

  return (
    <g>
      <motion.g
        style={{ ...origin, cursor: 'pointer' }}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: dim }}
        transition={{ scaleY: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: instant ? 0 : T.trunk }, opacity: { duration: 0.4, delay: instant ? 0 : T.trunk } }}
        onClick={(e) => { e.stopPropagation(); onTip(null); onSelect() }}
        onMouseEnter={mostrarTip} onMouseMove={mostrarTip} onMouseLeave={() => onTip(null)}
      >
        <g filter="url(#barkTex)">
          {/* root flare (base acampanada) */}
          <path d={`M ${bx - 104} ${g} C ${bx - 66} ${g - 58}, ${bx - 44} ${g - 96}, ${bx - 30} ${g - 120} L ${bx + 30} ${g - 120} C ${bx + 46} ${g - 96}, ${bx + 66} ${g - 58}, ${bx + 104} ${g} Z`}
            fill="url(#barkGrad)" />
          <path d={limb.outline} fill="url(#barkGrad)" stroke="#2c1c11" strokeOpacity={0.4} strokeWidth={1} />
          {/* vetas */}
          <path d={limb.center} fill="none" stroke="var(--color-corteza-luz)" strokeWidth={4} strokeOpacity={0.45} strokeLinecap="round" />
          <path d={limb.center} fill="none" stroke="var(--color-corteza-dark)" strokeWidth={2} strokeOpacity={0.4} strokeLinecap="round" transform="translate(16 0)" />
          <path d={limb.center} fill="none" stroke="var(--color-corteza-dark)" strokeWidth={2} strokeOpacity={0.4} strokeLinecap="round" transform="translate(-16 0)" />
        </g>
      </motion.g>

      {/* anillo de progreso (BD central) */}
      <motion.g
        style={{ cursor: 'pointer' }}
        initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: dim, scale: 1 }}
        transition={{ duration: 0.5, delay: instant ? 0 : T.ring }}
        onClick={(e) => { e.stopPropagation(); onTip(null); onSelect() }}
        onMouseEnter={mostrarTip} onMouseMove={mostrarTip} onMouseLeave={() => onTip(null)}
        role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onSelect() }}
      >
        <circle cx={ring.cx} cy={ring.cy} r={ring.r} fill="var(--color-noche-900)" fillOpacity={0.78} />
        <circle cx={ring.cx} cy={ring.cy} r={ring.r} fill="none" stroke="var(--color-linea)" strokeWidth={8} />
        <motion.circle
          cx={ring.cx} cy={ring.cy} r={ring.r} fill="none" stroke="var(--color-hecho)" strokeWidth={8} strokeLinecap="round"
          strokeDasharray={circ} transform={`rotate(-90 ${ring.cx} ${ring.cy})`} className="glow-hecho"
          initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: circ * (1 - progreso / 100) }}
          transition={{ duration: 1.1, ease: 'easeOut', delay: instant ? 0 : T.ring + 0.2 }}
        />
        <text x={ring.cx} y={ring.cy - 2} textAnchor="middle" className="tnum" fontSize={30} fontWeight={800} fill="var(--color-tinta)">{progreso}%</text>
        <text x={ring.cx} y={ring.cy + 20} textAnchor="middle" fontSize={12} fill="var(--color-tinta-dim)" letterSpacing={1}>BD CENTRAL</text>
      </motion.g>
    </g>
  )
}

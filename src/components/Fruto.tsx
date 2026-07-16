import { motion } from 'framer-motion'
import { useAnim } from '../lib/anim'
import type { OnTip } from '../lib/tipos'

// Fruto ámbar = entregable público vivo. Cuelga de su ramita y abre el link.
export default function Fruto({ x, y, delay, etiqueta, onClick, onTip }: {
  x: number; y: number; delay: number; etiqueta: string; onClick: () => void; onTip: OnTip
}) {
  const { instant } = useAnim()
  const r = 8
  const fy = y + 13

  const tip = (e: React.MouseEvent) =>
    onTip(e, { titulo: etiqueta, sub: 'Entregable público en vivo · clic para abrirlo en otra pestaña' })

  return (
    <motion.g
      style={{ cursor: 'pointer', transformBox: 'fill-box', transformOrigin: 'center' }}
      initial={{ scale: 0 }} animate={{ scale: 1 }}
      whileHover={{ scale: 1.2 }}
      transition={{ type: 'spring', stiffness: 240, damping: 12, delay: instant ? 0 : delay }}
      onClick={(e) => { e.stopPropagation(); onTip(null); onClick() }}
      onMouseEnter={tip} onMouseMove={tip} onMouseLeave={() => onTip(null)}
      role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick() }}
    >
      {/* pedúnculo */}
      <line x1={x} y1={y + 2} x2={x} y2={fy - r} stroke="#5b3d28" strokeWidth={1.6} />
      {/* halo pulsante */}
      <motion.circle cx={x} cy={fy} r={r} fill="none" stroke="var(--color-fruto)" strokeWidth={2}
        initial={{ scale: 1, opacity: 0.6 }}
        animate={instant ? undefined : { scale: [1, 2], opacity: [0.55, 0] }}
        transition={instant ? undefined : { duration: 2.4, repeat: Infinity, ease: 'easeOut', delay }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      <circle cx={x} cy={fy} r={r + 14} fill="transparent" />
      <circle cx={x} cy={fy} r={r} fill="url(#frutoGrad)" filter="url(#glowSoft)" />
      <circle cx={x - 2.4} cy={fy - 2.6} r={2.1} fill="#fff" fillOpacity={0.85} />
    </motion.g>
  )
}

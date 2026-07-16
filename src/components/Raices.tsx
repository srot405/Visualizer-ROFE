import { motion } from 'framer-motion'
import { useState } from 'react'
import { useAnim, T } from '../lib/anim'
import { GROUND } from '../lib/geometria'
import type { RaizGeo } from '../lib/geometria'
import type { OnTip } from '../lib/tipos'

export default function Raices({ raices, dim, onSelect, onTip }: { raices: RaizGeo[]; dim: number; onSelect: (id: string) => void; onTip: OnTip }) {
  const { instant } = useAnim()
  const [hover, setHover] = useState<string | null>(null)
  const base = { x: 800, y: GROUND }
  return (
    <g filter="url(#barkTex)">
      {raices.map((rz, j) => (
        <motion.path
          key={rz.raiz.id}
          d={rz.outline}
          fill="url(#barkGrad)"
          fillOpacity={hover === rz.raiz.id ? 0.85 : 0.42}
          stroke="var(--color-corteza-luz)" strokeOpacity={hover === rz.raiz.id ? 0.6 : 0.2} strokeWidth={1}
          style={{ cursor: 'pointer', transformBox: 'view-box', transformOrigin: `${base.x}px ${base.y}px` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: dim }}
          transition={{ scale: { duration: 0.7, ease: 'easeOut', delay: instant ? 0 : T.root(j) }, opacity: { duration: 0.4, delay: instant ? 0 : T.root(j) } }}
          onMouseEnter={(e) => { setHover(rz.raiz.id); onTip(e, { titulo: rz.raiz.nombre, sub: 'Raíz · infraestructura que sostiene todo · clic para ver el detalle' }) }}
          onMouseMove={(e) => onTip(e, { titulo: rz.raiz.nombre, sub: 'Raíz · infraestructura que sostiene todo · clic para ver el detalle' })}
          onMouseLeave={() => { setHover(null); onTip(null) }}
          onClick={(e) => { e.stopPropagation(); onTip(null); onSelect(rz.raiz.id) }}
        />
      ))}
    </g>
  )
}

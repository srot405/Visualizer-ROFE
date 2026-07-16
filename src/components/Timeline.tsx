import { motion } from 'framer-motion'
import { hitos } from '../data/arbol.data'

export default function Timeline({ foco, onFoco }: { foco: string | null; onFoco: (nodo: string) => void }) {
  return (
    <div className="border-t border-[var(--color-linea)] bg-[var(--color-noche-800)]/70 backdrop-blur px-4 py-2.5">
      <div className="flex items-center gap-1 overflow-x-auto scroll-thin">
        <span className="text-[10px] uppercase tracking-wider text-[var(--color-tinta-faint)] font-semibold shrink-0 pr-3">Hitos · ~4 semanas</span>
        {hitos.map((h, i) => {
          const activo = foco === h.nodo
          return (
            <button
              key={i}
              onClick={() => onFoco(h.nodo)}
              className="group shrink-0 flex flex-col items-center px-2.5 py-1 rounded-lg transition"
              style={{ background: activo ? 'color-mix(in srgb, var(--color-hecho) 14%, transparent)' : 'transparent' }}
            >
              <div className="flex items-center gap-1 w-full">
                <motion.span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: activo ? 'var(--color-hecho)' : 'var(--color-tinta-faint)' }}
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.4 + i * 0.06, type: 'spring', stiffness: 300 }}
                />
                {i < hitos.length - 1 && <span className="h-px w-8 bg-[var(--color-linea)]" />}
              </div>
              <span className="text-[9.5px] font-mono text-[var(--color-tinta-faint)] mt-0.5">{h.fecha.slice(5)}</span>
              <span className={`text-[10px] max-w-[130px] leading-tight mt-0.5 text-left ${activo ? 'text-[var(--color-tinta)]' : 'text-[var(--color-tinta-dim)]'}`}>{h.hito}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

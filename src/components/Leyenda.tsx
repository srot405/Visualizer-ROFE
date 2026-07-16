import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const items = [
  { c: 'var(--color-hecho)', t: 'Hoja verde — proceso hecho y funcionando' },
  { c: 'var(--color-curso)', t: 'Hoja con pulso — en construcción' },
  { c: 'var(--color-pend)', t: 'Yema punteada — pendiente / por sembrar' },
  { c: 'var(--color-fruto)', t: 'Fruto ámbar — entregable público en vivo (clic → abre)' },
  { c: 'var(--color-corteza)', t: 'Tronco — la base de datos central' },
]

export default function Leyenda() {
  const [open, setOpen] = useState(true)
  return (
    <div className="absolute left-4 bottom-4 z-10">
      <button onClick={() => setOpen((o) => !o)}
        className="text-[11px] font-semibold px-3 py-1.5 rounded-full border border-[var(--color-linea)] bg-[var(--color-panel)]/80 backdrop-blur text-[var(--color-tinta-dim)] hover:text-[var(--color-tinta)]">
        {open ? 'Ocultar leyenda' : 'Leyenda'} {open ? '▾' : '▸'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 8, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, y: 8, height: 0 }}
            className="mt-2 space-y-1.5 rounded-xl border border-[var(--color-linea)] bg-[var(--color-panel)]/85 backdrop-blur p-3 w-[300px]"
          >
            <li className="text-[11.5px] font-semibold text-[var(--color-tinta)] pb-1 border-b border-[var(--color-linea)]">
              👆 Todo es clickeable: cada elemento abre su ficha con qué se hizo y qué falta.
            </li>
            {items.map((it) => (
              <li key={it.t} className="flex items-center gap-2.5 text-[11.5px] text-[var(--color-tinta-dim)]">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: it.c }} />
                {it.t}
              </li>
            ))}
            <li className="flex items-center gap-2.5 text-[11.5px] text-[var(--color-tinta-faint)] pt-1 border-t border-[var(--color-linea)]">
              Más cerca del tronco = más prioritario. Las raíces sostienen todo.
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

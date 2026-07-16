import { motion } from 'framer-motion'
import { tour } from '../data/arbol.data'

export default function Tour({ paso, onPrev, onNext, onExit }: { paso: number; onPrev: () => void; onNext: () => void; onExit: () => void }) {
  const t = tour[paso]
  const ultimo = paso === tour.length - 1
  return (
    <>
      <div className="absolute inset-0 z-30 pointer-events-none bg-black/20" />
      <motion.div
        key={paso}
        className="absolute left-1/2 -translate-x-1/2 bottom-6 z-40 w-[min(560px,92vw)]"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      >
        <div className="rounded-2xl border border-[var(--color-hecho)]/40 bg-[var(--color-panel)] shadow-2xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-[var(--color-hecho)]">Presentación · paso {paso + 1}/{tour.length}</span>
            <button onClick={onExit} className="text-[11px] text-[var(--color-tinta-dim)] hover:text-[var(--color-tinta)]">Salir (Esc)</button>
          </div>
          <h3 className="text-lg font-bold text-[var(--color-tinta)] mb-1">{t.titulo}</h3>
          <p className="text-[13.5px] text-[var(--color-tinta-dim)] leading-relaxed">{t.texto}</p>

          <div className="flex items-center justify-between mt-4">
            <div className="flex gap-1.5">
              {tour.map((_, i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: i === paso ? 'var(--color-hecho)' : 'var(--color-linea)' }} />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={onPrev} disabled={paso === 0}
                className="px-3 py-1.5 rounded-lg border border-[var(--color-linea)] text-[13px] text-[var(--color-tinta-dim)] disabled:opacity-30 hover:text-[var(--color-tinta)]">← Anterior</button>
              <button onClick={ultimo ? onExit : onNext}
                className="px-4 py-1.5 rounded-lg bg-[var(--color-hecho)] text-[#04120c] font-semibold text-[13px] hover:brightness-110">{ultimo ? 'Terminar' : 'Siguiente →'}</button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}

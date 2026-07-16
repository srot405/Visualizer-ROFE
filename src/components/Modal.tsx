import { AnimatePresence, motion } from 'framer-motion'

export default function Modal({ open, onClose, titulo, subtitulo, children, wide }: {
  open: boolean; onClose: () => void; titulo: string; subtitulo?: string; children: React.ReactNode; wide?: boolean
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="absolute inset-0 z-40 grid place-items-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className={`relative w-full ${wide ? 'max-w-[760px] max-h-[86vh]' : 'max-w-[560px] max-h-[80vh]'} overflow-y-auto scroll-thin rounded-2xl border border-[var(--color-linea)] bg-[var(--color-panel)] shadow-2xl`}
            initial={{ scale: 0.94, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 10, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            <div className="flex items-start justify-between gap-4 p-5 border-b border-[var(--color-linea)] sticky top-0 bg-[var(--color-panel)]">
              <div>
                <h2 className="text-lg font-bold text-[var(--color-tinta)]">{titulo}</h2>
                {subtitulo && <p className="text-[12px] text-[var(--color-tinta-dim)] mt-0.5">{subtitulo}</p>}
              </div>
              <button onClick={onClose} aria-label="Cerrar" className="shrink-0 w-8 h-8 grid place-items-center rounded-lg border border-[var(--color-linea)] text-[var(--color-tinta-dim)] hover:text-[var(--color-tinta)]">✕</button>
            </div>
            <div className="p-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

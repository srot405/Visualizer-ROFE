import { AnimatePresence, motion } from 'framer-motion'
import type { NodoDetalle, Estado } from '../lib/tipos'

const ESTADO_META: Record<Estado, { label: string; color: string; bg: string }> = {
  completado: { label: 'Completado', color: 'var(--color-hecho)', bg: 'color-mix(in srgb, var(--color-hecho) 16%, transparent)' },
  'en-progreso': { label: 'En progreso', color: 'var(--color-curso)', bg: 'color-mix(in srgb, var(--color-curso) 16%, transparent)' },
  pendiente: { label: 'Pendiente', color: 'var(--color-pend)', bg: 'color-mix(in srgb, var(--color-pend) 16%, transparent)' },
}
const TIPO_LABEL: Record<string, string> = { raiz: 'Raíz · Infraestructura', tronco: 'Tronco · Base de datos', rama: 'Rama · Frente', hoja: 'Hoja · Proceso', brote: 'Brote · Departamento futuro' }

export default function Drawer({ nodo, onClose, onLink }: { nodo: NodoDetalle | null; onClose: () => void; onLink: (url: string) => void }) {
  return (
    <AnimatePresence>
      {nodo && (
        <>
          <motion.div className="absolute inset-0 bg-black/40 z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            className="absolute top-0 right-0 h-full w-full max-w-[420px] z-30 bg-[var(--color-panel)] border-l border-[var(--color-linea)] shadow-2xl overflow-y-auto scroll-thin"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <div className="p-6">
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--color-tinta-faint)] font-mono">{TIPO_LABEL[nodo.tipo]}</span>
                <button onClick={onClose} aria-label="Cerrar" className="shrink-0 w-8 h-8 grid place-items-center rounded-lg border border-[var(--color-linea)] text-[var(--color-tinta-dim)] hover:text-[var(--color-tinta)] hover:border-[var(--color-hecho)]">✕</button>
              </div>

              {nodo.ramaNombre && <p className="text-[12px] text-[var(--color-tinta-faint)] mb-1">{nodo.ramaNombre}</p>}
              <h2 className="text-xl font-bold leading-snug mb-3 text-[var(--color-tinta)]">{nodo.titulo}</h2>

              <div className="flex flex-wrap items-center gap-2 mb-5">
                {nodo.estado && (
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{ color: ESTADO_META[nodo.estado].color, background: ESTADO_META[nodo.estado].bg }}>
                    {ESTADO_META[nodo.estado].label}
                  </span>
                )}
                {typeof nodo.progreso === 'number' && (
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[var(--color-linea)] tnum text-[var(--color-tinta-dim)]">{nodo.progreso}% avance</span>
                )}
                {nodo.fecha && <span className="text-[11px] px-2.5 py-1 rounded-full border border-[var(--color-linea)] text-[var(--color-tinta-dim)] font-mono">{nodo.fecha}</span>}
              </div>

              {nodo.queEs && (
                <Section titulo="Qué es"><p className="text-[13.5px] leading-relaxed text-[var(--color-tinta-dim)]">{nodo.queEs}</p></Section>
              )}
              {nodo.detalle && !nodo.queEs && (
                <Section titulo="Descripción"><p className="text-[13.5px] leading-relaxed text-[var(--color-tinta-dim)]">{nodo.detalle}</p></Section>
              )}
              {nodo.detalle && nodo.queEs && (
                <p className="text-[12px] italic text-[var(--color-tinta-faint)] mb-5 border-l-2 border-[var(--color-linea)] pl-3">{nodo.detalle}</p>
              )}

              {nodo.logros && nodo.logros.length > 0 && (
                <Section titulo="Qué se logró">
                  <ul className="space-y-1.5">
                    {nodo.logros.map((l, i) => (
                      <li key={i} className="flex gap-2 text-[13px] text-[var(--color-tinta-dim)]"><span className="text-[var(--color-hecho)] mt-0.5">✓</span><span>{l}</span></li>
                    ))}
                  </ul>
                </Section>
              )}

              {nodo.falta && nodo.falta.length > 0 && (
                <Section titulo="Qué falta">
                  <ul className="space-y-1.5">
                    {nodo.falta.map((l, i) => (
                      <li key={i} className="flex gap-2 text-[13px] text-[var(--color-tinta-dim)]"><span className="text-[var(--color-pend)] mt-0.5">○</span><span>{l}</span></li>
                    ))}
                  </ul>
                </Section>
              )}

              {nodo.valor && (
                <div className="mt-4 rounded-xl border border-[var(--color-linea)] bg-[var(--color-noche-700)]/50 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--color-hecho)] font-semibold mb-1">Valor para la fundación</p>
                  <p className="text-[13px] leading-relaxed text-[var(--color-tinta)]">{nodo.valor}</p>
                </div>
              )}

              {nodo.links && nodo.links.map((lk) => {
                const editar = lk.url.indexOf('[EDITAR') !== -1
                return editar ? (
                  <p key={lk.etiqueta} className="mt-4 text-[12px] text-[var(--color-curso-warm)] font-mono">{lk.url}</p>
                ) : (
                  <button key={lk.etiqueta} onClick={() => onLink(lk.url)}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-fruto)] text-[#241300] font-semibold text-[13.5px] px-4 py-2.5 hover:brightness-110 transition">
                    {lk.etiqueta} ↗
                  </button>
                )
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function Section({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p className="text-[11px] uppercase tracking-wider text-[var(--color-tinta-faint)] font-semibold mb-1.5">{titulo}</p>
      {children}
    </div>
  )
}

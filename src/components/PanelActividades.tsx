import { ramas, raices, tronco } from '../data/arbol.data'
import { detHoja, detRama, detRaiz, detTronco, detBrote } from '../lib/detalle'
import { colorEstado } from '../lib/geometria'
import type { NodoDetalle, Estado } from '../lib/tipos'
import Modal from './Modal'

// Vista de lista de TODO el árbol: para quien prefiere leer el avance en orden
// en lugar de explorar el dibujo. Cada fila abre la misma ficha que el árbol.

const ICONO: Record<Estado, string> = { completado: '✓', 'en-progreso': '●', pendiente: '○' }
const ESTADO_LABEL: Record<Estado, string> = { completado: 'Hecho', 'en-progreso': 'En curso', pendiente: 'Futuro' }

export default function PanelActividades({ open, onClose, onSelect }: {
  open: boolean; onClose: () => void; onSelect: (n: NodoDetalle) => void
}) {
  const hojas = ramas.flatMap((r) => r.hojas)
  const hechas = hojas.filter((h) => h.estado === 'completado').length
  const enCurso = hojas.filter((h) => h.estado === 'en-progreso').length + 1 // +1 = la BD central
  const futuras = hojas.filter((h) => h.estado === 'pendiente').length + ramas.reduce((a, r) => a + (r.brotes?.length ?? 0), 0)

  const abrir = (n: NodoDetalle) => { onClose(); onSelect(n) }

  const fila = 'w-full flex items-start gap-2.5 text-left rounded-lg px-2.5 py-1.5 hover:bg-[var(--color-noche-700)]/60 transition group'

  return (
    <Modal wide open={open} onClose={onClose} titulo="📋 Todas las actividades"
      subtitulo={`${hechas} terminadas · ${enCurso} en construcción · ${futuras} futuras — haz clic en cualquiera para ver su ficha completa en el árbol`}>
      <div className="space-y-5">
        {/* tronco */}
        <section>
          <SectionTitle>El tronco — lo que une todo</SectionTitle>
          <button className={fila} onClick={() => abrir(detTronco(tronco))}>
            <EstadoDot estado={tronco.estado} />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-[var(--color-tinta)]">{tronco.nombre}
                <span className="ml-2 text-[11px] font-bold tnum" style={{ color: colorEstado[tronco.estado] }}>{tronco.progreso}%</span>
              </p>
              <p className="text-[11.5px] text-[var(--color-tinta-faint)] leading-snug">{tronco.lema}</p>
            </div>
          </button>
        </section>

        {/* ramas con sus actividades */}
        <section>
          <SectionTitle>Las ramas — frentes de trabajo (de más a menos prioritario)</SectionTitle>
          <div className="space-y-3">
            {ramas.map((r) => {
              const done = r.hojas.filter((h) => h.estado === 'completado').length
              return (
                <div key={r.id} className="rounded-xl border border-[var(--color-linea)] bg-[var(--color-noche-700)]/30 p-2">
                  <button className={fila} onClick={() => abrir(detRama(r))}>
                    <EstadoDot estado={r.estado} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold text-[var(--color-tinta)]">{r.nombre}
                        <span className="ml-2 text-[11px] font-bold tnum" style={{ color: colorEstado[r.estado] }}>{r.progreso}%</span>
                        {r.hojas.length > 0 && <span className="ml-2 text-[10.5px] text-[var(--color-tinta-faint)] tnum">{done}/{r.hojas.length} procesos hechos</span>}
                      </p>
                      <div className="mt-1 h-1 rounded-full bg-[var(--color-linea)] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${r.progreso}%`, background: colorEstado[r.estado] }} />
                      </div>
                    </div>
                  </button>
                  <ul className="mt-1 ml-2 border-l border-[var(--color-linea)] pl-2 space-y-0.5">
                    {r.hojas.map((h) => (
                      <li key={h.id}>
                        <button className={fila} onClick={() => abrir(detHoja(h, r.nombre))}>
                          <EstadoDot estado={h.estado} />
                          <div className="min-w-0">
                            <p className="text-[12.5px] text-[var(--color-tinta)] leading-snug">
                              {h.nombre}
                              {h.fecha && <span className="ml-2 text-[10px] font-mono text-[var(--color-tinta-faint)]">{h.fecha}</span>}
                              {h.fruto && h.fruto.url.indexOf('[EDITAR') === -1 && (
                                <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded-full bg-[color-mix(in_srgb,var(--color-fruto)_18%,transparent)] text-[var(--color-fruto)] font-semibold">en vivo ↗</span>
                              )}
                            </p>
                            <p className="text-[11px] text-[var(--color-tinta-faint)] leading-snug line-clamp-2 group-hover:line-clamp-none">{h.detalle}</p>
                          </div>
                        </button>
                      </li>
                    ))}
                    {(r.brotes ?? []).map((b) => (
                      <li key={b.id}>
                        <button className={fila} onClick={() => abrir(detBrote(b, r.nombre))}>
                          <EstadoDot estado="pendiente" />
                          <p className="text-[12.5px] text-[var(--color-tinta-dim)] leading-snug">{b.nombre}
                            <span className="ml-2 text-[10px] text-[var(--color-tinta-faint)]">departamento futuro</span>
                          </p>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        {/* raíces */}
        <section>
          <SectionTitle>Las raíces — infraestructura invisible que sostiene todo</SectionTitle>
          <ul className="space-y-0.5">
            {raices.map((rz) => (
              <li key={rz.id}>
                <button className={fila} onClick={() => abrir(detRaiz(rz))}>
                  <span className="shrink-0 mt-0.5 text-[13px] text-[var(--color-corteza-luz)]">⌄</span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] text-[var(--color-tinta)] leading-snug">{rz.nombre}</p>
                    <p className="text-[11px] text-[var(--color-tinta-faint)] leading-snug line-clamp-2 group-hover:line-clamp-none">{rz.detalle}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Modal>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] uppercase tracking-wider text-[var(--color-tinta-faint)] font-semibold mb-1.5">{children}</p>
}

function EstadoDot({ estado }: { estado: Estado }) {
  return (
    <span className="shrink-0 mt-0.5 inline-flex items-center justify-center w-[64px] gap-1 text-[10px] font-bold rounded-full px-1 py-0.5"
      style={{ color: colorEstado[estado], background: `color-mix(in srgb, ${colorEstado[estado]} 14%, transparent)` }}>
      {ICONO[estado]} {ESTADO_LABEL[estado]}
    </span>
  )
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { AnimCtx, prefersReducedMotion } from './lib/anim'
import { progresoGlobal } from './lib/geometria'
import { tour as tourData } from './data/arbol.data'
import type { NodoDetalle } from './lib/tipos'
import type { Camara } from './lib/camara'
import Arbol, { type Filtro } from './components/Arbol'
import KpiBar from './components/KpiBar'
import Drawer from './components/Drawer'
import Leyenda from './components/Leyenda'
import Timeline from './components/Timeline'
import PanelRoles from './components/PanelRoles'
import PanelAhorro from './components/PanelAhorro'
import PanelIA from './components/PanelIA'
import PanelActividades from './components/PanelActividades'
import Tour from './components/Tour'

type Panel = 'roles' | 'ahorro' | 'ia' | 'actividades' | null

const FILTROS: { id: Filtro; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'completado', label: 'Hecho' },
  { id: 'en-progreso', label: 'En curso' },
  { id: 'pendiente', label: 'Futuro' },
]
const DRAWER_W = 440

export default function App() {
  const [instant, setInstant] = useState(prefersReducedMotion())
  const [rk, setRk] = useState(0)
  const [nodo, setNodo] = useState<NodoDetalle | null>(null)
  const [filtro, setFiltro] = useState<Filtro>('todo')
  const [panel, setPanel] = useState<Panel>(null)
  const [tourStep, setTourStep] = useState<number | null>(null)
  const [timelineFoco, setTimelineFoco] = useState<string | null>(null)
  const [showSkip, setShowSkip] = useState(!prefersReducedMotion())
  const [hint, setHint] = useState(true)

  const camaraRef = useRef<Camara | null>(null)
  const registroRef = useRef<Record<string, { x: number; y: number }>>({})

  const global = useMemo(() => progresoGlobal(), [])
  const enTour = tourStep !== null
  const foco = enTour ? tourData[tourStep!].foco : timelineFoco

  const skip = useCallback(() => { setInstant(true); setRk((k) => k + 1); setShowSkip(false) }, [])
  useEffect(() => { const t = setTimeout(() => setShowSkip(false), 4600); return () => clearTimeout(t) }, [])

  // la pista de uso desaparece en cuanto la persona interactúa con algo
  useEffect(() => { if (nodo || panel || enTour || timelineFoco) setHint(false) }, [nodo, panel, enTour, timelineFoco])

  const onReady = useCallback((cam: Camara, reg: Record<string, { x: number; y: number }>) => {
    camaraRef.current = cam
    registroRef.current = reg
  }, [])

  // ---- control unificado de cámara ----
  useEffect(() => {
    const cam = camaraRef.current
    if (!cam) return
    let target: string | null = null
    let pad = 0
    let scale = 2.4
    if (nodo) { target = nodo.id; pad = DRAWER_W; scale = 2.4 }
    else if (enTour) { const f = tourData[tourStep!].foco; target = f; pad = 0; scale = f === 'raices' ? 1.9 : f === 'tronco' ? 2.2 : 2.3 }
    else if (timelineFoco) { target = timelineFoco; pad = 0; scale = 2.4 }
    if (target) {
      const p = registroRef.current[target]
      if (p) cam.focoEn(p, { padRight: pad, scale }); else cam.reset(true)
    } else {
      cam.reset(true)
    }
  }, [nodo, enTour, tourStep, timelineFoco])

  // paneles sincronizados con el tour
  useEffect(() => {
    if (!enTour) return
    const f = tourData[tourStep!].foco
    setPanel(f === 'roles' ? 'roles' : f === 'ahorro' ? 'ahorro' : null)
    setNodo(null)
  }, [tourStep, enTour])

  const iniciarTour = useCallback(() => { setInstant(true); setRk((k) => k + 1); setNodo(null); setTimelineFoco(null); setTourStep(0) }, [])
  const salirTour = useCallback(() => { setTourStep(null); setPanel(null) }, [])
  const nextTour = useCallback(() => setTourStep((s) => (s === null ? 0 : Math.min(tourData.length - 1, s + 1))), [])
  const prevTour = useCallback(() => setTourStep((s) => (s === null ? 0 : Math.max(0, s - 1))), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'p' || e.key === 'P') { if (!enTour) iniciarTour() }
      else if (e.key === 'Escape') { if (enTour) salirTour(); else if (panel) setPanel(null); else setNodo(null) }
      else if (enTour && e.key === 'ArrowRight') nextTour()
      else if (enTour && e.key === 'ArrowLeft') prevTour()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enTour, panel, iniciarTour, salirTour, nextTour, prevTour])

  const abrirLink = (url: string) => window.open(url, '_blank', 'noopener')
  const btn = 'text-[12px] font-medium px-3 py-1.5 rounded-lg border border-[var(--color-linea)] bg-[var(--color-panel)]/80 backdrop-blur text-[var(--color-tinta-dim)] hover:text-[var(--color-tinta)] hover:border-[var(--color-hecho)]/50 transition'
  const zbtn = 'w-9 h-9 grid place-items-center rounded-lg border border-[var(--color-linea)] bg-[var(--color-panel)]/85 backdrop-blur text-[var(--color-tinta-dim)] hover:text-[var(--color-tinta)] hover:border-[var(--color-hecho)]/50 text-lg leading-none'

  return (
    <AnimCtx.Provider value={{ instant }}>
      <div className="relative h-screen w-screen flex flex-col overflow-hidden">
        <KpiBar key={'kpi-' + rk} global={global} />

        <main className="relative flex-1 min-h-0">
          <div className="absolute inset-0">
            <Arbol key={'arbol-' + rk} filtro={filtro} foco={foco} onSelect={setNodo} onFruto={abrirLink} onReady={onReady} />
          </div>

          {/* paneles (arriba izq) */}
          <div className="absolute left-4 top-4 z-10 flex gap-2">
            <button className="text-[12px] font-semibold px-3.5 py-1.5 rounded-lg border border-[var(--color-hecho)]/60 bg-[color-mix(in_srgb,var(--color-hecho)_14%,var(--color-panel))] backdrop-blur text-[var(--color-tinta)] hover:brightness-110 transition"
              onClick={() => setPanel('actividades')}>📋 Actividades</button>
            <button className={btn} onClick={() => setPanel('roles')}>👤 Roles</button>
            <button className={btn} onClick={() => setPanel('ahorro')}>💰 Ahorro</button>
            <button className={btn} onClick={() => setPanel('ia')}>✨ IA</button>
          </div>

          {/* filtros + presentar (arriba der) */}
          <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
            <div className="flex rounded-lg border border-[var(--color-linea)] bg-[var(--color-panel)]/80 backdrop-blur overflow-hidden">
              {FILTROS.map((ff) => (
                <button key={ff.id} onClick={() => setFiltro(ff.id)} className="text-[12px] px-3 py-1.5 transition"
                  style={filtro === ff.id ? { background: 'var(--color-hecho)', color: '#04120c', fontWeight: 600 } : { color: 'var(--color-tinta-dim)' }}>
                  {ff.label}
                </button>
              ))}
            </div>
            <button className="text-[12px] font-semibold px-3.5 py-1.5 rounded-lg bg-[var(--color-hecho)] text-[#04120c] hover:brightness-110 transition" onClick={iniciarTour}>▶ Presentar</button>
            {showSkip && <button className={btn} onClick={skip}>Saltar intro</button>}
          </div>

          {/* controles de zoom (abajo der) */}
          <div className="absolute right-4 bottom-4 z-10 flex flex-col gap-1.5">
            <button className={zbtn} title="Acercar" onClick={() => camaraRef.current?.zoomBy(1.4)}>+</button>
            <button className={zbtn} title="Alejar" onClick={() => camaraRef.current?.zoomBy(1 / 1.4)}>−</button>
            <button className={zbtn} title="Ver todo el árbol" onClick={() => { setNodo(null); setTimelineFoco(null); camaraRef.current?.reset(true) }}>⌂</button>
          </div>

          {/* pista de uso inicial: invita a interactuar */}
          {hint && !enTour && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
              style={{ animation: 'hint-in 0.6s ease-out both', animationDelay: instant ? '0.5s' : '4.2s' }}>
              <div className="flex items-center gap-2 rounded-full border border-[var(--color-linea)] bg-[var(--color-panel)]/90 backdrop-blur px-4 py-2 shadow-xl">
                <span className="text-[14px]">👆</span>
                <span className="text-[12px] text-[var(--color-tinta-dim)]">
                  <b className="text-[var(--color-tinta)]">Toca cualquier hoja, fruto, rama o raíz</b> para ver qué se hizo — o abre <b className="text-[var(--color-hecho)]">📋 Actividades</b> para leerlo como lista
                </span>
              </div>
            </div>
          )}

          <Leyenda />
          <Drawer nodo={nodo} onClose={() => setNodo(null)} onLink={abrirLink} />

          {enTour && <Tour paso={tourStep!} onPrev={prevTour} onNext={nextTour} onExit={salirTour} />}
        </main>

        <Timeline foco={timelineFoco} onFoco={(n) => { setNodo(null); setTimelineFoco((cur) => (cur === n ? null : n)) }} />

        <PanelActividades open={panel === 'actividades'} onClose={() => setPanel(null)} onSelect={setNodo} />
        <PanelRoles open={panel === 'roles'} onClose={() => setPanel(null)} />
        <PanelAhorro open={panel === 'ahorro'} onClose={() => setPanel(null)} />
        <PanelIA open={panel === 'ia'} onClose={() => setPanel(null)} />
      </div>
    </AnimCtx.Provider>
  )
}

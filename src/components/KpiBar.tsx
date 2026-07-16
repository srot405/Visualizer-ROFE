import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { kpis, meta } from '../data/arbol.data'
import { useAnim, T } from '../lib/anim'

// separa "$", número (con . de miles) y sufijo
function parseVal(v: string) {
  const m = v.match(/^([^\d]*)([\d.]+)(.*)$/)
  if (!m) return { pre: '', num: null as number | null, suf: v }
  return { pre: m[1], num: parseInt(m[2].replace(/\./g, ''), 10), suf: m[3] }
}
const fmt = (n: number) => n.toLocaleString('es-CO')

function CountUp({ value, delay }: { value: string; delay: number }) {
  const { instant } = useAnim()
  const { pre, num, suf } = parseVal(value)
  const [disp, setDisp] = useState(instant || num === null ? value : `${pre}0${suf}`)

  useEffect(() => {
    if (num === null) { setDisp(value); return }
    if (instant) { setDisp(`${pre}${fmt(num)}${suf}`); return }
    let raf = 0
    const dur = 900
    let start = 0
    const tick = (ts: number) => {
      if (!start) start = ts
      const p = Math.min(1, (ts - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisp(`${pre}${fmt(Math.round(num * eased))}${suf}`)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    const to = setTimeout(() => { raf = requestAnimationFrame(tick) }, delay * 1000)
    return () => { clearTimeout(to); cancelAnimationFrame(raf) }
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  return <span className="tnum">{disp}</span>
}

export default function KpiBar({ global }: { global: number }) {
  const { instant } = useAnim()
  return (
    <header className="flex items-center gap-6 px-6 py-3 border-b border-[var(--color-linea)] bg-[var(--color-noche-800)]/70 backdrop-blur">
      <div className="min-w-0 shrink-0">
        <h1 className="text-[15px] font-bold leading-tight text-[var(--color-tinta)]">{meta.titulo}</h1>
        <p className="text-[11px] text-[var(--color-tinta-dim)]">{meta.subtitulo} · {meta.autor} · corte {meta.corteDatos}</p>
      </div>

      <div className="flex-1 flex flex-wrap items-center gap-x-5 gap-y-1 justify-center">
        {kpis.map((k, i) => (
          <div key={k.etiqueta} className="flex items-baseline gap-1.5">
            <span className="text-[18px] font-extrabold text-[var(--color-hecho)]">
              <CountUp value={k.valor} delay={instant ? 0 : T.kpi + i * 0.08} />
            </span>
            <span className="text-[10.5px] text-[var(--color-tinta-dim)] max-w-[130px] leading-tight">{k.etiqueta}</span>
          </div>
        ))}
      </div>

      <div className="shrink-0 flex items-center gap-2">
        <div className="relative w-11 h-11">
          <svg viewBox="0 0 40 40" className="w-11 h-11 -rotate-90">
            <circle cx="20" cy="20" r="16" fill="none" stroke="var(--color-linea)" strokeWidth="4" />
            <motion.circle
              cx="20" cy="20" r="16" fill="none" stroke="var(--color-hecho)" strokeWidth="4" strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 16}
              initial={{ strokeDashoffset: 2 * Math.PI * 16 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 16 * (1 - global / 100) }}
              transition={{ duration: 1.1, delay: instant ? 0 : T.kpi }}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[11px] font-bold tnum">{global}%</span>
        </div>
        <span className="text-[10.5px] text-[var(--color-tinta-dim)] leading-tight max-w-[70px]">Avance global</span>
      </div>
    </header>
  )
}

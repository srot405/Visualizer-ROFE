import { usoIA } from '../data/arbol.data'
import Modal from './Modal'

export default function PanelIA({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} titulo="Uso de Inteligencia Artificial" subtitulo="Hoy y lo que sigue">
      <div className="grid gap-5">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[var(--color-hecho)] font-semibold mb-2">IA en uso hoy</p>
          <ul className="space-y-2">
            {usoIA.hoy.map((t, i) => (
              <li key={i} className="flex gap-2 text-[13px] text-[var(--color-tinta-dim)]"><span className="text-[var(--color-hecho)] mt-0.5">✓</span><span>{t}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[var(--color-curso-warm)] font-semibold mb-2">Próximos usos de IA</p>
          <ul className="space-y-2">
            {usoIA.siguiente.map((t, i) => (
              <li key={i} className="flex gap-2 text-[13px] text-[var(--color-tinta-dim)]"><span className="text-[var(--color-curso-warm)] mt-0.5">→</span><span>{t}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  )
}

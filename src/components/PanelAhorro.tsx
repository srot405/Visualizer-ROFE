import { ahorro } from '../data/arbol.data'
import Modal from './Modal'

export default function PanelAhorro({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} titulo="Ahorro: hecho propio y local" subtitulo={ahorro.nota}>
      <div className="overflow-x-auto scroll-thin">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10.5px] uppercase tracking-wider text-[var(--color-tinta-faint)]">
              <th className="py-2 pr-3 font-semibold">Solución propia</th>
              <th className="py-2 pr-3 font-semibold">Evita pagar</th>
              <th className="py-2 font-semibold text-right">USD/mes</th>
            </tr>
          </thead>
          <tbody>
            {ahorro.items.map((it) => (
              <tr key={it.propio} className="border-t border-[var(--color-linea)] align-top">
                <td className="py-2.5 pr-3 text-[13px] text-[var(--color-tinta)]">{it.propio}</td>
                <td className="py-2.5 pr-3 text-[12.5px] text-[var(--color-tinta-dim)]">{it.evita}</td>
                <td className="py-2.5 text-[12.5px] text-[var(--color-curso-warm)] font-mono text-right whitespace-nowrap">{it.usdMes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[12px] text-[var(--color-tinta-faint)]">Costo mensual actual de operación de la infraestructura: <span className="text-[var(--color-hecho)] font-bold">$0</span>. Las cifras marcadas <span className="font-mono">[EDITAR]</span> son rangos de referencia a ajustar antes de presentar.</p>
    </Modal>
  )
}

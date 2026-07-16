import { roles } from '../data/arbol.data'
import Modal from './Modal'

export default function PanelRoles({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} titulo={roles.mensaje} subtitulo={roles.nota}>
      <ol className="space-y-2.5">
        {roles.items.map((r, i) => (
          <li key={r.rol} className="flex gap-3 items-start rounded-xl border border-[var(--color-linea)] bg-[var(--color-noche-700)]/40 p-3">
            <span className="shrink-0 w-7 h-7 grid place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-hecho)_18%,transparent)] text-[var(--color-hecho)] font-bold text-[13px] tnum">{i + 1}</span>
            <div>
              <p className="font-semibold text-[14px] text-[var(--color-tinta)]">{r.rol}{i === 0 && <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-[color-mix(in_srgb,var(--color-fruto)_20%,transparent)] text-[var(--color-fruto)]">contratado</span>}</p>
              <p className="text-[12.5px] text-[var(--color-tinta-dim)] leading-snug">{r.nota}</p>
            </div>
          </li>
        ))}
      </ol>
    </Modal>
  )
}

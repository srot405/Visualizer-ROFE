// Construye el objeto que alimenta el Drawer a partir de cada tipo de nodo.
import type { NodoDetalle, Hoja, Rama, Raiz, Tronco, Brote } from './tipos'

export function detTronco(t: Tronco): NodoDetalle {
  return {
    tipo: 'tronco',
    id: t.id,
    titulo: t.nombre,
    estado: t.estado,
    progreso: t.progreso,
    queEs: t.queEs,
    logros: t.logros,
    falta: t.falta,
    valor: t.valor,
    detalle: t.lema,
    links: t.links,
  }
}

export function detRama(r: Rama): NodoDetalle {
  const hechas = r.hojas.filter((h) => h.estado === 'completado').length
  const logros = r.hojas.filter((h) => h.estado === 'completado').map((h) => `${h.nombre}${h.fecha ? ` (${h.fecha})` : ''}`)
  const falta = r.hojas.filter((h) => h.estado !== 'completado').map((h) => h.nombre)
  const brotes = (r.brotes ?? []).map((b) => b.nombre)
  return {
    tipo: 'rama',
    id: r.id,
    titulo: r.nombre,
    estado: r.estado,
    progreso: r.progreso,
    queEs: r.queEs,
    logros: logros.length ? logros : undefined,
    falta: [...falta, ...brotes.map((b) => `Departamento futuro: ${b}`)],
    detalle: r.hojas.length ? `${hechas}/${r.hojas.length} procesos completados · Prioridad ${r.prioridad}` : `Prioridad ${r.prioridad}`,
  }
}

export function detHoja(h: Hoja, ramaNombre: string): NodoDetalle {
  return {
    tipo: 'hoja',
    id: h.id,
    titulo: h.nombre,
    estado: h.estado,
    fecha: h.fecha,
    detalle: h.detalle,
    links: h.fruto ? [h.fruto] : undefined,
    ramaNombre,
  }
}

export function detRaiz(r: Raiz): NodoDetalle {
  return { tipo: 'raiz', id: r.id, titulo: r.nombre, detalle: r.detalle }
}

export function detBrote(b: Brote, ramaNombre: string): NodoDetalle {
  return {
    tipo: 'brote',
    id: b.id,
    titulo: b.nombre,
    estado: 'pendiente',
    detalle: 'Departamento aún sin automatizar. Cada entrevista de diagnóstico (P0) convierte este brote en una rama nueva del árbol: sus tareas repetitivas se vuelven procesos automáticos.',
    ramaNombre,
  }
}

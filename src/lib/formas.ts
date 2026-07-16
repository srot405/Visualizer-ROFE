// Formas SVG artesanales: hoja (almendra) y trazo de vena.
const rad = (d: number) => (d * Math.PI) / 180
const f = (n: number) => n.toFixed(1)

// Hoja tipo almendra centrada en (cx,cy), largo r, orientada a `ang` grados.
export function hojaPath(cx: number, cy: number, r: number, ang: number): string {
  const a = rad(ang)
  const tip = { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }
  const bot = { x: cx - Math.cos(a) * r * 0.7, y: cy - Math.sin(a) * r * 0.7 }
  const px = -Math.sin(a) * r * 0.6
  const py = Math.cos(a) * r * 0.6
  const c1 = { x: cx + px, y: cy + py }
  const c2 = { x: cx - px, y: cy - py }
  return `M ${f(bot.x)} ${f(bot.y)} Q ${f(c1.x)} ${f(c1.y)} ${f(tip.x)} ${f(tip.y)} Q ${f(c2.x)} ${f(c2.y)} ${f(bot.x)} ${f(bot.y)} Z`
}

// Vena central de la hoja
export function venaPath(cx: number, cy: number, r: number, ang: number): string {
  const a = rad(ang)
  const tip = { x: cx + Math.cos(a) * r * 0.85, y: cy + Math.sin(a) * r * 0.85 }
  const bot = { x: cx - Math.cos(a) * r * 0.55, y: cy - Math.sin(a) * r * 0.55 }
  return `M ${f(bot.x)} ${f(bot.y)} L ${f(tip.x)} ${f(tip.y)}`
}

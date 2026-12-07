const COLORS = ["#ff5fa2", "#8b5cf6", "#0b3dff", "#ffe48a", "#b6f5d6", "#ff7a6b"]
const STAR =
  "M50 4 C53 38 62 47 96 50 C62 53 53 62 50 96 C47 62 38 53 4 50 C38 47 47 38 50 4 Z"

/** Lanza destellos de colores desde un punto de la pantalla. */
export function sparkleBurst(x: number, y: number, count = 10) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5
    const dist = 50 + Math.random() * 70
    const size = 10 + Math.random() * 14
    const el = document.createElement("div")
    el.className = "burst"
    el.style.left = `${x}px`
    el.style.top = `${y}px`
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`)
    el.style.setProperty("--dy", `${Math.sin(angle) * dist}px`)
    el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><path d="${STAR}" fill="${COLORS[i % COLORS.length]}"/></svg>`
    document.body.appendChild(el)
    el.addEventListener("animationend", () => el.remove())
  }
}

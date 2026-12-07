import * as React from "react"
import { cn } from "@/lib/utils"

/** Contenedor que pinta un aura holográfica bajo el cursor y un borde iridiscente al hover. */
export function HoloCard({ className, onPointerMove, ...props }: React.ComponentProps<"div">) {
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`)
    onPointerMove?.(e)
  }
  return <div onPointerMove={handleMove} className={cn("holo-card rounded-2xl", className)} {...props} />
}

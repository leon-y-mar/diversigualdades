import { useId } from "react"
import { cn } from "@/lib/utils"

/** Destello de 4 puntas azul con halo cálido — el ícono de la marca. */
export function Sparkle({ className, glow = true }: { className?: string; glow?: boolean }) {
  const id = useId()
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("overflow-visible", className)}>
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0%" stopColor="#ffe48a" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#ff7a6b" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ff5fa2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0%" stopColor="#9fd0ff" />
          <stop offset="35%" stopColor="#2a6bff" />
          <stop offset="100%" stopColor="#0b3dff" />
        </radialGradient>
      </defs>
      {glow && <circle cx="50" cy="50" r="48" fill={`url(#${id}-halo)`} />}
      <path
        d="M50 4 C53 38 62 47 96 50 C62 53 53 62 50 96 C47 62 38 53 4 50 C38 47 47 38 50 4 Z"
        fill={`url(#${id}-core)`}
      />
    </svg>
  )
}

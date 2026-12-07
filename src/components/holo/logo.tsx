import { Sparkle } from "./sparkle"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#inicio" className={cn("group flex items-center gap-2", className)} aria-label="Diversigualdades, inicio">
      <span className="relative grid size-8 place-items-center">
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--holo-pink),var(--holo-violet)_70%)] opacity-90 blur-[6px] transition-transform duration-500 group-hover:scale-125" />
        <Sparkle className="relative size-5 transition-transform duration-500 group-hover:rotate-45" glow={false} />
      </span>
      <span className="font-display text-lg font-bold tracking-tight">Diversigualdades</span>
    </a>
  )
}

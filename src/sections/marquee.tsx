import { Sparkle } from "@/components/holo/sparkle"
import { values } from "@/content"

export function Marquee() {
  const items = [...values, ...values]
  return (
    <div className="relative overflow-hidden border-y bg-primary py-5 text-primary-foreground" aria-label="Nuestros valores">
      <div className="marquee flex w-max items-center gap-8 hover:[animation-play-state:paused]">
        {items.map((v, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl font-semibold tracking-tight whitespace-nowrap sm:text-3xl" aria-hidden={i >= values.length}>
            <span className={i % 3 === 1 ? "holo-text" : undefined}>{v}</span>
            <Sparkle className="size-5" glow={false} />
          </span>
        ))}
      </div>
    </div>
  )
}

import { useState } from "react"
import { Check, Crown, Users, Wrench } from "lucide-react"
import { SectionHeading } from "@/components/holo/section-heading"
import { HoloCard } from "@/components/holo/holo-card"
import { Reveal } from "@/components/holo/reveal"
import { Sparkle } from "@/components/holo/sparkle"
import { assembly, board, commissions, electionSteps, type OrgNode } from "@/content"
import { cn } from "@/lib/utils"

function Node({ node, active, onSelect, big }: { node: OrgNode; active: boolean; onSelect: () => void; big?: boolean }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        "holo-card cursor-pointer rounded-full border after:!hidden px-4 py-2 text-sm font-medium transition-colors",
        big && "px-6 py-3 font-display text-base font-bold",
        active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-foreground/30"
      )}
      data-active={active}
    >
      {node.name}
    </button>
  )
}

const tiers = [
  { icon: Users, label: "Decide", nodes: [assembly], big: true },
  { icon: Crown, label: "Dirige · 7 cargos", nodes: board },
  { icon: Wrench, label: "Ejecuta", nodes: commissions },
]

export function Structure() {
  const [selected, setSelected] = useState<OrgNode>(assembly)

  return (
    <section id="como-funciona" className="relative overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32">
      <div className="holo-orb -top-48 -right-40 size-[34rem] opacity-50" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Cómo funciona"
          className="[&>p:first-child]:text-primary-foreground/60"
          title={<>Organizados para <span className="holo-text">durar</span>.</>}
          description={<span className="text-primary-foreground/70">Tres niveles con roles claros. Toca cada uno para ver qué hace.</span>}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="relative">
            {tiers.map((t, ti) => (
              <div key={t.label} className="relative pb-10 pl-10 last:pb-0">
                {ti < tiers.length - 1 && <span className="absolute top-8 bottom-0 left-[15px] w-px bg-gradient-to-b from-holo-pink via-holo-violet to-holo-blue opacity-70" />}
                <span className="absolute top-0 left-0 grid size-8 place-items-center rounded-full border border-white/20 bg-white/10">
                  <t.icon className="size-4" />
                </span>
                <p className="mb-3 pt-1.5 text-xs font-semibold tracking-[0.18em] text-primary-foreground/60 uppercase">{t.label}</p>
                <div className="flex flex-wrap gap-2 text-foreground">
                  {t.nodes.map((n) => (
                    <Node key={n.name} node={n} big={t.big} active={selected.name === n.name} onSelect={() => setSelected(n)} />
                  ))}
                </div>
              </div>
            ))}
          </Reveal>

          <div className="lg:sticky lg:top-28 lg:self-start" aria-live="polite">
            <HoloCard data-active="true" key={selected.name} className="animate-in fade-in-0 zoom-in-95 border border-white/15 bg-white/[0.06] p-7 backdrop-blur">
              <Sparkle className="size-8" />
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">{selected.name}</h3>
              <p className="mt-1 text-primary-foreground/70">{selected.summary}</p>
              <ul className="mt-6 grid gap-3">
                {selected.does.map((d) => (
                  <li key={d} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-holo-mint" />
                    {d}
                  </li>
                ))}
              </ul>
            </HoloCard>
          </div>
        </div>

        <div className="mt-24">
          <Reveal>
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Elecciones cada año, paso a paso</h3>
            <p className="mt-2 text-primary-foreground/70">Mandato de un año. Reelección posible solo por un periodo más.</p>
          </Reveal>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {electionSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <HoloCard className="h-full border border-white/15 bg-white/[0.04] p-5">
                  <span className="font-display text-4xl font-extrabold holo-text">{i + 1}</span>
                  <h4 className="mt-3 font-semibold">{s.title}</h4>
                  <p className="mt-1 text-sm text-primary-foreground/65">{s.text}</p>
                </HoloCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

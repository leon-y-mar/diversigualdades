import { SectionHeading } from "@/components/holo/section-heading"
import { HoloCard } from "@/components/holo/holo-card"
import { Reveal } from "@/components/holo/reveal"
import { goals } from "@/content"

export function About() {
  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Quiénes somos"
            title={<>Jóvenes que convierten la diversidad en <span className="holo-text">acción</span>.</>}
            description="Diversigualdades nació en la Universidad Nacional Federico Villarreal. Somos una organización estudiantil autónoma y sin fines de lucro, con sede en Lima y la mirada puesta en todo el Perú."
          />
        </div>
        <ol className="grid gap-4">
          {goals.map((g, i) => (
            <Reveal key={g.title} delay={i * 80}>
              <HoloCard className="flex items-start gap-5 border bg-card p-6">
                <span className="font-display text-sm font-bold text-muted-foreground tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">{g.title}</h3>
                  <p className="mt-1 text-muted-foreground">{g.text}</p>
                </div>
              </HoloCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

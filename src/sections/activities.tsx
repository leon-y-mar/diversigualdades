import { SectionHeading } from "@/components/holo/section-heading"
import { HoloCard } from "@/components/holo/holo-card"
import { Reveal } from "@/components/holo/reveal"
import { activities } from "@/content"

export function Activities() {
  return (
    <section id="que-hacemos" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading eyebrow="Qué hacemos" title="De la conversación a la acción." description="Así llevamos nuestros objetivos al día a día." />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((a, i) => (
          <Reveal key={a.title} delay={(i % 3) * 90}>
            <HoloCard className="flex h-full gap-5 border bg-card p-6 sm:block sm:p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                <a.icon className="size-5" />
              </span>
              <div><h3 className="font-display sm:mt-6 text-xl font-bold tracking-tight">{a.title}</h3>
              <p className="mt-2 text-muted-foreground">{a.text}</p></div>
            </HoloCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/holo/section-heading"
import { HoloCard } from "@/components/holo/holo-card"
import { Reveal } from "@/components/holo/reveal"
import { ESTATUTO_URL, SHOW_ESTATUTO, financeRules, fundingSources, keyNumbers } from "@/content"

export function Transparency() {
  return (
    <section id="transparencia" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Transparencia"
        title="Reglas claras. Cuentas abiertas."
        description="Para quienes nos financian, nos regulan o se alían con nosotros: así se toman las decisiones y se cuida cada recurso."
      />

      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-4">
        {keyNumbers.map((k, i) => (
          <Reveal key={k.label} delay={i * 80} className="bg-background p-6 sm:p-8">
            <dd className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{k.value}</dd>
            <dt className="mt-2 font-medium">{k.label}</dt>
            <p className="mt-1 text-sm text-muted-foreground">{k.hint}</p>
          </Reveal>
        ))}
      </dl>

      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <Reveal>
          <h3 className="font-display text-2xl font-bold tracking-tight">De dónde vienen los fondos</h3>
          <ul className="mt-6 grid gap-3">
            {fundingSources.map((f) => (
              <li key={f.text} className="flex items-center gap-4 rounded-xl border bg-card p-4">
                <f.icon className="size-5 shrink-0" />
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal>
            <h3 className="font-display text-2xl font-bold tracking-tight">Cómo se cuidan</h3>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {financeRules.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <HoloCard className="h-full border bg-card p-5">
                  <r.icon className="size-5" />
                  <h4 className="mt-3 font-semibold">{r.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
                </HoloCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {SHOW_ESTATUTO && <Reveal className="mt-12">
        <Button asChild variant="outline" size="lg" className="rounded-full">
          <a href={ESTATUTO_URL} target="_blank" rel="noreferrer">
            <FileText /> Leer el estatuto completo (PDF)
          </a>
        </Button>
      </Reveal>}
    </section>
  )
}

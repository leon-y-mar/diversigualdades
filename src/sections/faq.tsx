import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeading } from "@/components/holo/section-heading"
import { Reveal } from "@/components/holo/reveal"
import { faqs } from "@/content"

export function Faq() {
  return (
    <section id="preguntas" className="mx-auto grid max-w-6xl gap-10 px-5 py-24 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
      <SectionHeading eyebrow="Preguntas frecuentes" title="Lo que más nos preguntan." />
      <Reveal delay={100}>
        <Accordion type="single" collapsible defaultValue="item-0" className="rounded-2xl border bg-card px-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="py-5 font-display text-lg font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  )
}

import { ArrowRight, Check } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/holo/section-heading"
import { HoloCard } from "@/components/holo/holo-card"
import { Reveal } from "@/components/holo/reveal"
import { audiences } from "@/content"

export function Audiences({ onPick }: { onPick: (path: string) => void }) {
  return (
    <section id="para-ti" className="relative overflow-hidden bg-muted/50 py-24 sm:py-32">
      <div className="holo-orb -bottom-40 -left-40 size-[28rem] opacity-30" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Para ti"
          title="¿Cómo podemos trabajar juntos?"
          description="Elige quién eres y te contamos qué aportamos."
        />
        <Reveal delay={120}>
          <Tabs defaultValue={audiences[0].id} className="mt-10">
            <TabsList className="h-auto w-full flex-wrap gap-1 rounded-full bg-background p-1 shadow-sm sm:w-fit">
              {audiences.map((a) => (
                <TabsTrigger
                  key={a.id}
                  value={a.id}
                  className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <a.icon /> {a.tab}
                </TabsTrigger>
              ))}
            </TabsList>
            {audiences.map((a) => (
              <TabsContent key={a.id} value={a.id} className="mt-6 data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-2">
                <HoloCard data-active="true" className="grid gap-8 border bg-card p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
                  <div className="flex flex-col justify-between gap-6">
                    <div>
                      <a.icon className="size-8" strokeWidth={1.5} />
                      <h3 className="mt-5 font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
                        {a.headline}
                      </h3>
                    </div>
                    <Button
                      asChild
                      size="lg"
                      className="holo-button w-fit rounded-full"
                      onClick={() => onPick("aliado")}
                    >
                      <a href="#sumate">
                        {a.cta} <ArrowRight />
                      </a>
                    </Button>
                  </div>
                  <ul className="grid gap-4 self-center">
                    {a.points.map((p) => (
                      <li key={p} className="flex gap-3 text-base">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                          <Check className="size-3.5" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </HoloCard>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  )
}

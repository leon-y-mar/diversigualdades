import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HoloCard } from "@/components/holo/holo-card"
import { Reveal } from "@/components/holo/reveal"
import { Sparkle } from "@/components/holo/sparkle"
import { sparkleBurst } from "@/components/holo/burst"
import { joinPaths } from "@/content"
import { cn } from "@/lib/utils"

export function Join({ path, onPath }: { path: string; onPath: (p: string) => void }) {
  const [sent, setSent] = useState<string | null>(null)

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    // TODO: conectar a un backend (Formspree, Google Forms, Supabase…). Por ahora solo confirma en pantalla.
    const btn = e.currentTarget.querySelector("button[type=submit]")
    const r = btn?.getBoundingClientRect()
    if (r) sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 16)
    setSent(String(data.get("nombre") || "").split(" ")[0] || "")
  }

  return (
    <section id="sumate" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className="holo-orb top-1/2 left-1/2 -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-40" />
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Sparkle className="sparkle-twinkle mx-auto size-14" />
          <h2 className="mt-6 font-display text-4xl leading-[1] font-extrabold tracking-tight text-balance sm:text-6xl">
            Hay un lugar para ti aquí.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">Elige cómo quieres participar y te escribimos.</p>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-12 max-w-3xl">
          <HoloCard data-active="true" className="border bg-background/80 p-6 backdrop-blur-xl sm:p-10">
            {sent !== null ? (
              <div className="py-10 text-center animate-in fade-in-0 zoom-in-95">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check />
                </span>
                <h3 className="mt-6 font-display text-3xl font-bold tracking-tight">¡Gracias{sent ? `, ${sent}` : ""}!</h3>
                <p className="mt-2 text-muted-foreground">Recibimos tu interés. Pronto nos pondremos en contacto.</p>
                <Button variant="outline" className="mt-8 rounded-full" onClick={() => setSent(null)}>
                  Enviar otra respuesta
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-6">
                <fieldset>
                  <legend className="mb-3 text-sm font-medium">Quiero sumarme como…</legend>
                  <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
                    {joinPaths.map((p) => {
                      const on = path === p.id
                      return (
                        <label
                          key={p.id}
                          className={cn(
                            "holo-card cursor-pointer rounded-xl border p-4 after:!hidden transition-colors",
                            on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-foreground/30"
                          )}
                          data-active={on}
                        >
                          <input type="radio" name="tipo" value={p.id} checked={on} onChange={() => onPath(p.id)} className="sr-only" />
                          <span className="font-semibold">{p.title}</span>
                          <span className={cn("mt-1 block text-sm", on ? "text-primary-foreground/70" : "text-muted-foreground")}>{p.text}</span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="nombre">Nombre</Label>
                    <Input id="nombre" name="nombre" required autoComplete="name" placeholder="Tu nombre" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="correo">Correo</Label>
                    <Input id="correo" name="correo" type="email" required autoComplete="email" placeholder="tucorreo@ejemplo.com" />
                  </div>
                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="org">{path === "aliado" ? "Institución u organización" : "Universidad y carrera"}</Label>
                    <Input id="org" name="org" placeholder={path === "aliado" ? "Nombre de la institución" : "Ej. UNFV · Psicología"} />
                  </div>
                </div>
                <Button type="submit" size="lg" className="holo-button h-12 w-full rounded-full text-base sm:w-fit sm:px-8">
                  Enviar <ArrowRight />
                </Button>
              </form>
            )}
          </HoloCard>
        </Reveal>
      </div>
    </section>
  )
}

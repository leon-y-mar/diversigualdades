import { useEffect, useRef } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkle } from "@/components/holo/sparkle"
import { sparkleBurst } from "@/components/holo/burst"
import { heroFacts } from "@/content"

/** Orbe holográfico que persigue suavemente el cursor (lerp). */
function useFollow(ref: React.RefObject<HTMLDivElement | null>, area: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    const box = area.current
    if (!el || !box) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect()
      tx = (e.clientX - r.left - r.width / 2) * 0.35
      ty = (e.clientY - r.top - r.height / 2) * 0.35
    }
    const loop = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      el.style.translate = `${x}px ${y}px`
      raf = requestAnimationFrame(loop)
    }
    box.addEventListener("pointermove", onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      box.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [ref, area])
}

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const orb = useRef<HTMLDivElement>(null)
  useFollow(orb, section)

  return (
    <section
      id="inicio"
      ref={section}
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      {/* Orbe + destello (referencia visual) */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-start justify-end pt-10 lg:items-center lg:pt-0 lg:pr-[6%]">
        <div ref={orb} className="relative -mt-6 -mr-36 size-[20rem] opacity-90 sm:-mr-24 sm:size-[26rem] lg:mr-0 lg:size-[32rem] lg:opacity-100">
          <div className="holo-orb inset-[8%]" />
          <div className="absolute top-[14%] left-[10%] size-20 sm:size-28 lg:size-32">
            <Sparkle className="sparkle-twinkle size-full" />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_35%,var(--background)_80%)] lg:bg-[linear-gradient(90deg,var(--background)_30%,transparent_70%)]" />

      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="max-w-3xl">
          <Badge variant="outline" className="mb-6 gap-2 px-3 py-1 text-xs">
            <span className="size-2 rounded-full bg-holo-pink" />
            Colectivo juvenil · UNFV · Lima, Perú
          </Badge>
          <h1 className="font-display text-[clamp(2.75rem,8vw,6.25rem)] leading-[0.92] font-extrabold tracking-[-0.04em] text-balance">
            La igualdad se construye <span className="holo-text">en&nbsp;comunidad.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-foreground/75 sm:text-xl">
            Somos estudiantes que defienden la equidad de género, la diversidad sexual y los derechos de la comunidad
            LGTBIQ+. Creamos espacios seguros dentro y fuera de la universidad.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="holo-button h-12 rounded-full px-7 text-base"
              onClick={(e) => sparkleBurst(e.clientX, e.clientY)}
            >
              <a href="#sumate">
                Quiero sumarme <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-background/60 px-7 text-base backdrop-blur">
              <a href="#para-ti">Soy una institución</a>
            </Button>
          </div>
        </div>

        <dl className="mt-16 grid max-w-3xl gap-6 border-t pt-8 sm:grid-cols-3">
          {heroFacts.map((f) => (
            <div key={f.title}>
              <dt className="font-display text-lg font-bold">{f.title}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#nosotros"
        aria-label="Bajar a Nosotros"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted-foreground sm:block"
      >
        <ArrowDown className="size-5" />
      </a>
    </section>
  )
}

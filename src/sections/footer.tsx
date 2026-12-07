import { Separator } from "@/components/ui/separator"
import { Logo } from "@/components/holo/logo"
import { ESTATUTO_URL, SHOW_ESTATUTO, nav } from "@/content"

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="h-1 w-full bg-[linear-gradient(90deg,var(--holo-yellow),var(--holo-coral),var(--holo-pink),var(--holo-violet),var(--holo-blue),var(--holo-mint))]" />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm text-primary-foreground/65">
              Colectivo juvenil por la equidad de género, la diversidad sexual y los derechos de la comunidad LGTBIQ+. Lima, Perú.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm" aria-label="Pie de página">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="holo-link w-fit pb-0.5 text-primary-foreground/80 hover:text-primary-foreground">
                {n.label}
              </a>
            ))}
            <a href="#preguntas" className="holo-link w-fit pb-0.5 text-primary-foreground/80 hover:text-primary-foreground">Preguntas</a>
            {SHOW_ESTATUTO && <a href={ESTATUTO_URL} target="_blank" rel="noreferrer" className="holo-link w-fit pb-0.5 text-primary-foreground/80 hover:text-primary-foreground">
              Estatuto 2025
            </a>}
          </nav>
        </div>
        <Separator className="my-10 bg-white/15" />
        <p className="text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Colectivo Diversigualdades · Organización autónoma y sin fines de lucro.
        </p>
      </div>
    </footer>
  )
}

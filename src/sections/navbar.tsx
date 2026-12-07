import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Logo } from "@/components/holo/logo"
import { nav } from "@/content"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled ? "border-b bg-background/75 backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="holo-link pb-1 text-foreground/75 transition-colors hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="holo-button hidden rounded-full sm:inline-flex">
            <a href="#sumate">Súmate</a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menú">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-hidden">
              <div className="holo-orb -top-24 -right-24 size-72 opacity-60" />
              <SheetHeader className="relative">
                <SheetTitle className="font-display text-xl">Diversigualdades</SheetTitle>
                <SheetDescription>Colectivo juvenil por la equidad y la diversidad.</SheetDescription>
              </SheetHeader>
              <nav className="relative flex flex-col px-4" aria-label="Móvil">
                {nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a href={item.href} className="border-b py-4 font-display text-2xl font-semibold tracking-tight">
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="relative mt-auto p-4">
                <SheetClose asChild>
                  <Button asChild size="lg" className="holo-button w-full rounded-full">
                    <a href="#sumate">Súmate al colectivo</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

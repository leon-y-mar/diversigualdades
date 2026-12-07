import { useCallback, useState } from "react"
import { Navbar } from "@/sections/navbar"
import { Hero } from "@/sections/hero"
import { Marquee } from "@/sections/marquee"
import { About } from "@/sections/about"
import { Audiences } from "@/sections/audiences"
import { Activities } from "@/sections/activities"
import { Structure } from "@/sections/structure"
import { Transparency } from "@/sections/transparency"
import { Join } from "@/sections/join"
import { Faq } from "@/sections/faq"
import { Footer } from "@/sections/footer"

export default function App() {
  const [path, setPath] = useState("activo")
  const pick = useCallback((p: string) => setPath(p), [])
  return (
    <>
      <a href="#nosotros" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Audiences onPick={pick} />
        <Activities />
        <Structure />
        <Transparency />
        <Join path={path} onPath={setPath} />
        <Faq />
      </main>
      <Footer />
    </>
  )
}

import { Reveal } from "./reveal"
import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
  align?: "left" | "center"
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        <span className="size-1.5 rounded-full bg-[conic-gradient(var(--holo-pink),var(--holo-violet),var(--holo-blue),var(--holo-mint),var(--holo-yellow),var(--holo-pink))]" />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base text-pretty text-muted-foreground sm:text-lg">{description}</p>}
    </Reveal>
  )
}

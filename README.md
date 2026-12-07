# Diversigualdades — web informativa

Landing responsive del Colectivo Diversigualdades, basada en su Estatuto 2025 (`public/estatuto-diversigualdades-2025.pdf`).

**Stack:** Vite + React + TypeScript · Tailwind CSS v4 · shadcn/ui (Radix) · lucide-react

```bash
npm install
npm run dev     # desarrollo
npm run build   # producción → dist/
```

## Estructura
- `src/content.ts` — todo el texto (editar aquí, no en los componentes)
- `src/sections/` — una sección por archivo
- `src/components/ui/` — componentes shadcn
- `src/components/holo/` — identidad holográfica: orbe, destello, cards con aura, reveal, burst
- `src/index.css` — tokens (primary negro + paleta holográfica) y efectos

## Pendiente
- El formulario de "Súmate" solo confirma en pantalla: falta conectarlo a un backend (Formspree, Google Forms, Supabase…).
- Agregar redes sociales y correo de contacto reales.

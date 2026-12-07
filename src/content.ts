/**
 * Contenido simplificado a partir del Estatuto de Diversigualdades (2025).
 * Todo dato viene del estatuto; no hay cifras inventadas.
 */
import {
  BookOpen,
  Building2,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Landmark,
  Megaphone,
  Mic,
  Palette,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react"

export const ESTATUTO_URL = "./estatuto-diversigualdades-2025.pdf"
/** En el build de artefacto (VITE_ARTIFACT=1) no se publica el PDF. */
export const SHOW_ESTATUTO = !import.meta.env.VITE_ARTIFACT

export const nav = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#para-ti", label: "Para ti" },
  { href: "#que-hacemos", label: "Qué hacemos" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#transparencia", label: "Transparencia" },
]

export const values = [
  "Equidad de género",
  "Diversidad sexual",
  "Derechos humanos",
  "Educación sexual integral",
  "Espacios seguros",
  "Inclusión",
  "Comunidad LGTBIQ+",
]

export const heroFacts = [
  { title: "Autónoma", text: "Independiente y sin fines de lucro." },
  { title: "Abierta", text: "Para estudiantes de cualquier carrera o universidad." },
  { title: "Democrática", text: "Elecciones cada año con voto secreto." },
]

export const goals: { title: string; text: string }[] = [
  { title: "Equidad sin discriminación", text: "En la universidad y en la sociedad." },
  { title: "Visibilidad LGTBIQ+", text: "Espacios de integración, apoyo y formación para estudiantes." },
  { title: "Derechos para todas las personas", text: "Humanos, sexuales y reproductivos." },
  { title: "Educación que transforma", text: "Sobre diversidad, identidad de género y educación sexual integral." },
  { title: "Alianzas que suman", text: "Con organizaciones dentro y fuera de la universidad." },
]

export type Audience = {
  id: string
  tab: string
  icon: LucideIcon
  headline: string
  points: string[]
  cta: string
}

export const audiences: Audience[] = [
  {
    id: "universidades",
    tab: "Universidades",
    icon: GraduationCap,
    headline: "Un aliado estudiantil para campus más seguros e inclusivos.",
    points: [
      "Talleres, charlas y conferencias sobre equidad de género y derechos LGTBIQ+.",
      "Apoyo para implementar educación sexual integral.",
      "Acompañamiento y redes de apoyo para estudiantes ante discriminación o violencia.",
      "Participación en investigación y publicaciones académicas.",
    ],
    cta: "Llevar un taller a mi facultad",
  },
  {
    id: "gobierno",
    tab: "Gobierno",
    icon: Landmark,
    headline: "Una voz joven, organizada y con estructura formal.",
    points: [
      "Campañas de sensibilización con alcance directo a estudiantes.",
      "Participación en foros, mesas y espacios de diálogo.",
      "Incidencia social y política en temas de diversidad e inclusión.",
      "Interlocución clara: Presidencia con representación oficial y firma de alianzas.",
    ],
    cta: "Coordinar una alianza",
  },
  {
    id: "aliados",
    tab: "Aliados e inversores",
    icon: Building2,
    headline: "Cada sol se usa en la misión. Y se rinde cuentas.",
    points: [
      "Los fondos se usan solo para los fines del colectivo.",
      "Todo gasto se aprueba antes por la Junta Directiva y queda registrado.",
      "Informes financieros periódicos ante la Asamblea General.",
      "Si el colectivo se disuelve, los recursos pasan a organizaciones afines. Nadie se los reparte.",
    ],
    cta: "Apoyar con recursos",
  },
]

export const activities: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Mic, title: "Talleres y foros", text: "Conversatorios y capacitaciones sobre diversidad e inclusión." },
  { icon: Megaphone, title: "Campañas y activismo", text: "Sensibilización dentro y fuera de la universidad." },
  { icon: BookOpen, title: "Investigación", text: "Publicaciones y difusión de información sobre derechos LGTBIQ+." },
  { icon: Palette, title: "Cultura, arte y deporte", text: "Eventos que celebran la diversidad y el respeto." },
  { icon: HeartHandshake, title: "Acompañamiento", text: "Redes de apoyo psicológico y legal ante discriminación o violencia." },
  { icon: Sparkles, title: "Alianzas", text: "Trabajo con instituciones, colectivos y redes de apoyo." },
]

export type OrgNode = { name: string; summary: string; does: string[] }

export const assembly: OrgNode = {
  name: "Asamblea General",
  summary: "Todos los miembros activos. Es quien tiene la última palabra.",
  does: [
    "Aprueba y modifica el estatuto.",
    "Elige y remueve a la Junta Directiva.",
    "Aprueba el informe anual de gestión.",
    "Define la estrategia del colectivo.",
  ],
}

export const board: OrgNode[] = [
  {
    name: "Presidencia",
    summary: "Representa y lidera el colectivo.",
    does: ["Representa ante instituciones y medios.", "Firma documentos y alianzas.", "Supervisa todos los proyectos."],
  },
  {
    name: "Vicepresidencia",
    summary: "Apoya a la Presidencia y la reemplaza si hace falta.",
    does: ["Supervisa las comisiones.", "Apoya la planificación estratégica.", "Coordina acciones con organizaciones afines."],
  },
  {
    name: "Secretaría General",
    summary: "Administra y documenta.",
    does: ["Lleva actas y archivo oficial.", "Convoca reuniones y asambleas.", "Registra miembros y elabora informes."],
  },
  {
    name: "Formación y Educación",
    summary: "Diseña espacios de aprendizaje.",
    does: ["Talleres, charlas y conferencias.", "Materiales educativos.", "Trabajo con instituciones educativas en ESI."],
  },
  {
    name: "Activismo y Eventos",
    summary: "Lleva la causa a la calle y al campus.",
    does: ["Campañas de sensibilización.", "Eventos culturales y sociales.", "Representación en marchas y foros."],
  },
  {
    name: "Bienestar",
    summary: "Cuida a quienes forman parte.",
    does: ["Acompañamiento emocional.", "Redes de apoyo psicológico y legal.", "Integración de nuevos miembros."],
  },
  {
    name: "Tesorería",
    summary: "Administra el dinero con transparencia.",
    does: ["Registra ingresos y egresos.", "Elabora presupuestos y balances.", "Presenta informes financieros."],
  },
]

export const commissions: OrgNode[] = [
  {
    name: "Comisión de Acciones",
    summary: "Ejecuta campañas y eventos.",
    does: ["Activismo y visibilización.", "Talleres de liderazgo.", "Promueve el voluntariado estudiantil."],
  },
  {
    name: "Comisión de Imagen y Redes",
    summary: "Comunica y conecta.",
    does: ["Redes sociales y plataformas.", "Diseño gráfico y audiovisual.", "Contenido educativo digital."],
  },
  {
    name: "Comisión Económica",
    summary: "Consigue y ordena los recursos.",
    does: ["Busca donaciones y subvenciones.", "Organiza actividades de recaudación.", "Compra materiales para actividades."],
  },
]

export const keyNumbers = [
  { value: "3", label: "niveles de gobierno", hint: "Asamblea, Junta y Comisiones" },
  { value: "7", label: "cargos directivos", hint: "Elegidos por votación" },
  { value: "1 año", label: "de mandato", hint: "Reelección solo una vez" },
  { value: "2/3", label: "para disolverse", hint: "De los miembros activos" },
]

export const electionSteps = [
  { title: "Se forma el Comité Electoral", text: "3 miembros activos que no postulan, elegidos 2 meses antes." },
  { title: "Postulación", text: "6+ meses como miembro activo, sin sanciones y con un plan de trabajo." },
  { title: "Votación", text: "Secreta y universal, presencial o virtual." },
  { title: "Resultados", text: "Gana la mayoría simple. Si hay empate, segunda vuelta." },
  { title: "Transición", text: "En máximo 2 semanas, con informe de gestión de la junta saliente." },
]

export const fundingSources = [
  { icon: HeartHandshake, text: "Donaciones y aportes voluntarios de miembros y aliados" },
  { icon: Scale, text: "Subvenciones de programas de diversidad e inclusión" },
  { icon: Sparkles, text: "Autogestión: eventos, rifas y ferias" },
  { icon: Building2, text: "Aportes de aliados estratégicos" },
]

export const financeRules = [
  { icon: ShieldCheck, title: "Uso exclusivo", text: "El dinero solo financia los fines del colectivo." },
  { icon: HandCoins, title: "Aprobación previa", text: "Cada gasto lo aprueba la Junta Directiva antes de hacerse." },
  { icon: BookOpen, title: "Registro detallado", text: "Tesorería y Comisión Económica registran cada ingreso y egreso." },
  { icon: Users, title: "Rendición de cuentas", text: "Informes periódicos ante la Asamblea General." },
]

export const joinPaths = [
  {
    id: "activo",
    title: "Miembro activo",
    text: "Participas en actividades, integras comisiones y votas en la Asamblea.",
  },
  {
    id: "voluntario",
    title: "Voluntariado",
    text: "Colaboras cuando puedes, en las actividades que te interesen.",
  },
  {
    id: "aliado",
    title: "Institución aliada",
    text: "Universidad, entidad pública u organización que quiere sumar.",
  },
]

export const faqs = [
  {
    q: "¿Tengo que estudiar en la UNFV?",
    a: "No. El colectivo nació en la Universidad Nacional Federico Villarreal, pero está abierto a estudiantes de cualquier carrera y universidad.",
  },
  {
    q: "¿Tengo que ser parte de la comunidad LGTBIQ+?",
    a: "No. Puede sumarse toda persona universitaria que quiera promover la equidad de género y el respeto a la diversidad sexual.",
  },
  {
    q: "¿Quién toma las decisiones?",
    a: "La Asamblea General, formada por todos los miembros activos. Ella elige a la Junta Directiva, aprueba su informe anual y define la estrategia.",
  },
  {
    q: "¿Cómo se usa el dinero que recibe el colectivo?",
    a: "Solo para cumplir sus fines. Cada gasto se aprueba antes, se registra y se reporta a la Asamblea. Es una organización sin fines de lucro.",
  },
  {
    q: "¿Puedo postular a la Junta Directiva?",
    a: "Sí, si llevas al menos seis meses como miembro activo, no tienes sanciones y presentas un plan de trabajo para el cargo.",
  },
  {
    q: "¿Qué pasa con los recursos si el colectivo se disuelve?",
    a: "Se entregan a organizaciones afines que defiendan los mismos valores. La disolución requiere el voto de al menos dos tercios de los miembros activos.",
  },
]

import type { PortfolioContent } from "./content.types";

export const contentEs: PortfolioContent = {
  nav: {
    about: "Perfil",
    experience: "Experiencia",
    project: "Proyecto",
    stack: "Stack",
    hire: "Contacto",
  },
  hero: {
    badge: "Disponible",
    greeting: "// Hola, soy",
    role: "Ingeniero de Software",
    sub: "Full-Stack Web · Mobile · IoT",
    typed: "Software Engineer — construyo productos end-to-end.",
    cta1: "Contacto",
    cta2: "Ver experiencia",
    loc: "México",
    remote: "En línea",
    chip: "Ganador TecNM",
    floatChip: "¡Hola! 👋",
  },
  stats: {
    s1: "años enviando software",
    s2: "empresas y equipos",
    s3: "dominios: web · mobile · IoT",
    s4: "premio estatal de innovación",
  },
  about: {
    kicker: "perfil",
    title: "Construyo productos digitales de punta a punta.",
    p1: "Soy Sergio, ingeniero de software que lleva ideas de cero a producción — apps mobile, sistemas IoT y plataformas full-stack web. Desde 2017 he enviado software real para startups, manufactura y negocios multi-sucursal, moviéndome con soltura entre backend, frontend, mobile y hardware.",
    p2: "Mi enfoque es entregar valor tangible: soluciones robustas, colaboración en equipos ágiles y productos que conectan negocios con la era digital. Trabajo en remoto para equipos internacionales.",
    langLabel: "idioma",
    esLvl: "Español — Nativo",
    enLvl: "Inglés — Profesional",
  },
  exp: {
    kicker: "trayectoria",
    title: "Experiencia",
    roles: [
      {
        period: "Mar 2022 — Hoy",
        tag: "Startup · iOS + Backend",
        role: "Backend & iOS Developer",
        company: "CAPT",
        bullets: [
          "Equipo multidisciplinario bajo metodología Agile: planeación, revisión y entrega continua del producto.",
          "Desarrollo de productos y servicios de software a la medida para terceros, cuidando calidad, rendimiento y confiabilidad.",
        ],
      },
      {
        period: "Abr 2021 — Feb 2022",
        tag: "SaaS · Fintech",
        role: "Desarrollador FullStack",
        company: "Pinder MX",
        bullets: [
          "Desarrollo de un SaaS de servicios contables automatizados en tiempo real, priorizando simplicidad de uso y rendimiento.",
        ],
      },
      {
        period: "Ene 2020 — Mar 2021",
        tag: "Web · Android nativo",
        role: "Desarrollador Web / Mobile",
        company: "Zaro Transportation",
        bullets: [
          "Construcción y mantenimiento de módulos web y funciones en app Android nativa: backend, frontend y mobile.",
        ],
      },
      {
        period: "Abr 2019 — Ene 2020",
        tag: "Migración de legado",
        role: "Desarrollador FoxPro / SQL Server / PHP",
        company: "Lapco Manufacturing, Inc.",
        bullets: [
          "Refactorización y migración de un sistema legado, con resultados que superaron las expectativas de rendimiento y estabilidad.",
        ],
      },
    ],
  },
  proj: {
    kicker: "proyectos personales",
    title: "Proyectos seleccionados",
    backLabel: "← Volver",
    viewMore: "Ver detalles →",
    items: [
      {
        slug: "panini-2026-tracker",
        title: "Rastreador del álbum Mundial Panini 2026",
        desc: "Contenido pendiente — se agregará próximamente.",
        tech: [],
        features: [],
      },
      {
        slug: "finance-tracker-ios",
        title: "App de finanzas personales (iOS)",
        desc: "Contenido pendiente — se agregará próximamente.",
        tech: [],
        features: [],
      },
      {
        slug: "idr-greenhouse",
        award: "Ganador — Concurso Estatal TecNM · Ago 2021",
        title: "Invernaderos inteligentes IoT",
        desc: "Plataforma IoT en tiempo real que automatiza el monitoreo y la gestión de invernaderos tradicionales e hidropónicos. Programación de chips, sensores y actuadores con un dashboard web en vivo — diseñada para llevar agricultura de precisión a zonas rurales.",
        tech: ["ESP32 / Arduino", "IoT", "Web en tiempo real", "Sensores & Actuadores"],
        features: [
          "Monitoreo en tiempo real",
          "Sensores y actuadores conectados",
          "Programación de chips (ESP32)",
          "Dashboard web en vivo",
          "Riego e hidroponía automatizados",
          "Enfocado en zonas rurales",
        ],
      },
    ],
  },
  stack: {
    kicker: "competencias técnicas",
    title: "Stack técnico",
    groups: [
      { name: "Lenguajes", items: ["Swift", "TypeScript", "JavaScript", "PHP", "Java", "C#", "SQL"] },
      { name: "Mobile", items: ["SwiftUI", "Android (Java)"] },
      { name: "Backend", items: ["Node.js", "Express", "Laravel"] },
      { name: "Frontend", items: ["Vue.js", "Blade"] },
      { name: "Bases de datos", items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "SQL Server"] },
      { name: "IoT & otros", items: ["Arduino / ESP32", "Geolocalización", "SDKs", "IA"] },
    ],
  },
  edu: {
    kicker: "formación",
    title: "Educación",
    items: [
      {
        tag: "Ingeniería",
        degree: "Ingeniería en Informática — Desarrollo de Software",
        school: "Instituto Tecnológico de Torreón",
      },
      {
        tag: "Técnico",
        degree: "Técnico en Mantenimiento de Sistemas Electrónicos",
        school: "CONALEP Coahuila",
      },
    ],
  },
  contact: {
    kicker: "contacto",
    title: "Trabajemos juntos.",
    subtitle: "Cuéntame tu proyecto y enseguida nos ponemos en contacto.",
    nameLabel: "TU NOMBRE",
    emailLabel: "TU EMAIL",
    msgLabel: "MENSAJE",
    send: "Enviar mensaje",
    sentTitle: "¡Mensaje listo!",
    sentMsg: "Se abrió tu cliente de correo con el mensaje. Si no, escríbeme por LinkedIn.",
  },
  footer: {
    built: "Ingeniero de software",
    top: "Volver arriba",
  },
};

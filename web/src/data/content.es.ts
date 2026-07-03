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
    closeLabel: "Cerrar",
    prevLabel: "Anterior",
    nextLabel: "Siguiente",
    items: [
      {
        slug: "panini-2026-tracker",
        title: "Rastreador del álbum Mundial Panini 2026",
        desc: "Control del álbum de estampas del Mundial 2026: qué tienes, qué te falta y qué tan cerca estás de completar cada selección, con progreso en tiempo real por confederación y por equipo.",
        tech: ["Next.js", "React", "Node.js", "API propia"],
        features: [
          "Panel general con progreso del álbum",
          "Vista por selección con estado de cada figurita",
          "Alta rápida por código o nombre",
          "Equipos completos y casi completos",
          "Cuentas de usuario",
          "Interfaz bilingüe ES/EN con temas",
        ],
        detail: [
          "Pensada para coleccionistas que quieren saber exactamente qué les falta, qué tienen repetido y qué tan cerca están de completar cada selección, sin llevar la cuenta a mano ni adivinar en el panel oficial.",
          "El panel general desglosa el avance por confederación (CONMEBOL, UEFA, CONCACAF, CAF, AFC, OFC) y por sección (Panini, FIFA World Cup, Coca-Cola), mientras que la vista por equipo permite marcar figuritas obtenidas en segundos gracias a la búsqueda con autocompletado.",
        ],
        link: { href: "https://mundial-tracker.srivera.xyz/", label: "Visitar sitio →" },
        image: {
          src: "/projects/panini-2026-tracker/dashboard.png",
          alt: "Panel general: progreso del álbum, distribución y avance por confederación",
        },
        gallery: [
          {
            src: "/projects/panini-2026-tracker/dashboard.png",
            alt: "Panel general: progreso del álbum, distribución y avance por confederación",
          },
          {
            src: "/projects/panini-2026-tracker/album-equipo.png",
            alt: "Vista de selección: figuritas de Ecuador con estado tengo/falta/duplicada",
          },
          {
            src: "/projects/panini-2026-tracker/agregar-figuritas.png",
            alt: "Alta rápida de figuritas por código o nombre",
          },
          {
            src: "/projects/panini-2026-tracker/login.png",
            alt: "Inicio de sesión",
          },
          {
            src: "/projects/panini-2026-tracker/crear-cuenta.png",
            alt: "Registro de cuenta nueva",
          },
        ],
      },
      {
        slug: "finance-tracker-ios",
        title: "App de finanzas personales (iOS)",
        desc: "App nativa de iOS para el control financiero diario: presupuestos, deudas con estrategias de pago reales y metas de ahorro con aportación mensual calculada automáticamente.",
        tech: ["Swift", "SwiftUI", "SwiftData", "MVVM"],
        features: [
          "Resumen diario con racha y presupuestos",
          "Registro de gastos en segundos",
          "Estrategias de deuda: Bola de nieve y Avalancha",
          "Metas con aportación mensual automática",
          "Reportes con Perspectivas generadas",
          "Diseño nativo en modo oscuro",
        ],
        detail: [
          "Un proyecto personal para llevar el control financiero diario sin depender de una hoja de cálculo, construido como app nativa de iOS.",
          "Incluye presupuestos por categoría, cuentas consolidadas en un solo patrimonio neto, y deudas con estrategias de pago Bola de nieve y Avalancha, con interés proyectado y meses restantes. Las metas de ahorro calculan automáticamente cuánto aportar cada mes, y los reportes incluyen una sección de Perspectivas con insights generados sobre tasa de ahorro y gasto por categoría.",
          "Construida con SwiftUI y SwiftData bajo arquitectura MVVM, con diseño nativo en modo oscuro.",
        ],
        image: {
          src: "/projects/finance-tracker-ios/resumen.png",
          alt: "Resumen: saldo, racha diaria y presupuestos a vigilar de un vistazo",
        },
        gallery: [
          {
            src: "/projects/finance-tracker-ios/resumen.png",
            alt: "Resumen: saldo, racha diaria y presupuestos a vigilar de un vistazo",
          },
          {
            src: "/projects/finance-tracker-ios/cuentas.png",
            alt: "Cuentas: patrimonio neto consolidado entre efectivo y tarjetas",
          },
          {
            src: "/projects/finance-tracker-ios/deudas.png",
            alt: "Deudas: estrategias Bola de nieve y Avalancha con interés proyectado",
          },
          {
            src: "/projects/finance-tracker-ios/reportes-tendencia.png",
            alt: "Reportes: ingresos vs. gastos y tendencia de saldo en el tiempo",
          },
          {
            src: "/projects/finance-tracker-ios/reportes-perspectivas.png",
            alt: "Reportes: gasto por categoría, métricas clave y Perspectivas generadas",
          },
          {
            src: "/projects/finance-tracker-ios/transacciones.png",
            alt: "Transacciones agrupadas por día con el neto ya calculado",
          },
          {
            src: "/projects/finance-tracker-ios/presupuestos.png",
            alt: "Presupuestos por categoría con cadencia y disponible restante",
          },
          {
            src: "/projects/finance-tracker-ios/metas.png",
            alt: "Metas de ahorro con aportación mensual calculada automáticamente",
          },
          {
            src: "/projects/finance-tracker-ios/nueva-transaccion.png",
            alt: "Registrar un gasto en segundos: teclado numérico y categorías a un toque",
          },
        ],
      },
      {
        slug: "idr-greenhouse",
        award: "Ganador — Concurso Estatal TecNM · Ago 2021",
        title: "Invernaderos inteligentes IoT",
        desc: "Plataforma IoT para automatizar y monitorear cultivos hidropónicos y de agricultura de precisión en tiempo real: un ESP32 conectado a los sensores y actuadores del sistema hidráulico se comunica en vivo con un dashboard web, sin tener que estar frente al invernadero.",
        tech: ["ESP32 (C++)", "Socket.io", "Node.js / Express", "Vue.js"],
        features: [
          "Monitoreo en tiempo real de sensores",
          "Sensores de nivel del tanque de nutrientes",
          "Panel de control de bombas y servomotores",
          "Configuración fina por actuador",
          "Historial automático de mediciones",
          "Cuentas de usuario con JWT",
        ],
        detail: [
          "El ESP32 publica en vivo, por WebSockets (Socket.io), las lecturas de sensores y el estado de los actuadores; el backend en Node.js las retransmite a todos los clientes conectados y, mediante una tarea programada cada hora, guarda una instantánea en la base de datos para alimentar el historial.",
          "Las rutas de dispositivos y configuración están protegidas con autenticación por JWT, y el servidor aplica cabeceras de seguridad HTTP (Helmet) sobre Express — pensado para operar sin supervisión constante en campo.",
        ],
        image: {
          src: "/projects/idr-greenhouse/dashboard.png",
          alt: "Dashboard: sensores en vivo, estado del dispositivo y paneles de control",
        },
        gallery: [
          {
            src: "/projects/idr-greenhouse/dashboard.png",
            alt: "Dashboard: sensores en vivo, estado del dispositivo y paneles de control",
          },
          {
            src: "/projects/idr-greenhouse/historial-mediciones.png",
            alt: "Historial de mediciones registradas automáticamente",
          },
          {
            src: "/projects/idr-greenhouse/config-servomotores.png",
            alt: "Panel de configuración de servomotores",
          },
          {
            src: "/projects/idr-greenhouse/editar-servomotor.png",
            alt: "Edición de la configuración de un servomotor individual",
          },
          {
            src: "/projects/idr-greenhouse/login.png",
            alt: "Inicio de sesión",
          },
          {
            src: "/projects/idr-greenhouse/crear-cuenta.png",
            alt: "Registro de cuenta nueva",
          },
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

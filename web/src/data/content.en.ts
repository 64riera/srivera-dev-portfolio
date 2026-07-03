import type { PortfolioContent } from "./content.types";

export const contentEn: PortfolioContent = {
  nav: {
    about: "About",
    experience: "Experience",
    project: "Project",
    stack: "Stack",
    hire: "Contact",
  },
  hero: {
    badge: "Available",
    greeting: "// Hi, I’m",
    role: "Software Engineer",
    sub: "Full-Stack Web · Mobile · IoT",
    typed: "Software Engineer — I build products end-to-end.",
    cta1: "Contact",
    cta2: "See experience",
    loc: "Mexico",
    remote: "Online",
    chip: "TecNM Winner",
    floatChip: "Hi there! 👋",
  },
  stats: {
    s1: "years shipping software",
    s2: "companies & teams",
    s3: "domains: web · mobile · IoT",
    s4: "state innovation award",
  },
  about: {
    kicker: "about",
    title: "I build digital products end-to-end.",
    p1: "I’m Sergio, a software engineer who takes ideas from zero to production — mobile apps, IoT systems and full-stack web platforms. Since 2017 I’ve shipped real software for startups, manufacturing and multi-branch businesses, moving fluidly across backend, frontend, mobile and hardware.",
    p2: "My focus is delivering tangible value: robust solutions, collaboration in agile teams, and products that connect businesses to the digital era. I work remotely with international teams.",
    langLabel: "language",
    esLvl: "Spanish — Native",
    enLvl: "English — Professional",
  },
  exp: {
    kicker: "track record",
    title: "Experience",
    roles: [
      {
        period: "Mar 2022 — Now",
        tag: "Startup · iOS + Backend",
        role: "Backend & iOS Developer",
        company: "CAPT",
        bullets: [
          "Cross-functional Agile team: planning, reviews and continuous delivery of the product.",
          "Building bespoke software products and services for third parties, focused on quality, performance and reliability.",
        ],
      },
      {
        period: "Apr 2021 — Feb 2022",
        tag: "SaaS · Fintech",
        role: "Fullstack Developer",
        company: "Pinder MX",
        bullets: [
          "Built a real-time automated accounting SaaS, prioritizing ease of use and performance.",
        ],
      },
      {
        period: "Jan 2020 — Mar 2021",
        tag: "Web · Native Android",
        role: "Web / Mobile Developer",
        company: "Zaro Transportation",
        bullets: [
          "Built and maintained web modules and native Android features across backend, frontend and mobile.",
        ],
      },
      {
        period: "Apr 2019 — Jan 2020",
        tag: "Legacy migration",
        role: "FoxPro / SQL Server / PHP Developer",
        company: "Lapco Manufacturing, Inc.",
        bullets: [
          "Refactored and migrated a legacy system, delivering results that exceeded performance and stability expectations.",
        ],
      },
    ],
  },
  proj: {
    kicker: "personal projects",
    title: "Selected Projects",
    backLabel: "← Back",
    viewMore: "View details →",
    closeLabel: "Close",
    prevLabel: "Previous",
    nextLabel: "Next",
    items: [
      {
        slug: "panini-2026-tracker",
        title: "Panini 2026 World Cup Album Tracker",
        desc: "Track your Panini World Cup 2026 sticker album: what you have, what you're missing, and how close you are to completing each team, with real-time progress by confederation and by team.",
        tech: ["Next.js", "React", "Node.js", "Own API"],
        features: [
          "Overview panel with album progress",
          "Per-team view with each sticker's status",
          "Quick add by code or name",
          "Completed and near-complete teams",
          "User accounts",
          "Bilingual ES/EN interface with themes",
        ],
        detail: [
          "Built for collectors who want to know exactly what they're missing, what they have duplicates of, and how close they are to completing each team — without keeping track by hand or guessing on the official panel.",
          "The overview panel breaks down progress by confederation (CONMEBOL, UEFA, CONCACAF, CAF, AFC, OFC) and by section (Panini, FIFA World Cup, Coca-Cola), while the per-team view lets you mark stickers obtained in seconds thanks to autocomplete search.",
        ],
        link: { href: "https://mundial-tracker.srivera.xyz/", label: "Visit site →" },
        image: {
          src: "/projects/panini-2026-tracker/dashboard.png",
          alt: "Overview panel: album progress, breakdown, and progress by confederation",
        },
        gallery: [
          {
            src: "/projects/panini-2026-tracker/dashboard.png",
            alt: "Overview panel: album progress, breakdown, and progress by confederation",
          },
          {
            src: "/projects/panini-2026-tracker/album-equipo.png",
            alt: "Team view: Ecuador's stickers with have/missing/duplicate status",
          },
          {
            src: "/projects/panini-2026-tracker/agregar-figuritas.png",
            alt: "Quick sticker entry by code or name",
          },
          {
            src: "/projects/panini-2026-tracker/login.png",
            alt: "Login",
          },
          {
            src: "/projects/panini-2026-tracker/crear-cuenta.png",
            alt: "New account sign-up",
          },
        ],
      },
      {
        slug: "finance-tracker-ios",
        title: "Personal Finance App (iOS)",
        desc: "Native iOS app for daily financial control: budgets, debt payoff with real strategies, and savings goals with automatically calculated monthly contributions.",
        tech: ["Swift", "SwiftUI", "SwiftData", "MVVM"],
        features: [
          "Daily summary with streak and budgets",
          "Log expenses in seconds",
          "Debt strategies: Snowball and Avalanche",
          "Goals with automatic monthly contribution",
          "Reports with generated Insights",
          "Native dark-mode design",
        ],
        detail: [
          "A personal project for daily financial control without relying on a spreadsheet, built as a native iOS app.",
          "Includes category budgets, accounts consolidated into a single net worth figure, and debt payoff with Snowball and Avalanche strategies, with projected interest and months remaining. Savings goals automatically calculate the required monthly contribution, and reports include a generated Insights section covering savings rate and spending by category.",
          "Built with SwiftUI and SwiftData under an MVVM architecture, with native dark-mode design.",
        ],
        image: {
          src: "/projects/finance-tracker-ios/resumen.png",
          alt: "Summary: balance, daily streak, and budgets to watch at a glance",
        },
        gallery: [
          {
            src: "/projects/finance-tracker-ios/resumen.png",
            alt: "Summary: balance, daily streak, and budgets to watch at a glance",
          },
          {
            src: "/projects/finance-tracker-ios/cuentas.png",
            alt: "Accounts: net worth consolidated across cash and cards",
          },
          {
            src: "/projects/finance-tracker-ios/deudas.png",
            alt: "Debts: Snowball and Avalanche strategies with projected interest",
          },
          {
            src: "/projects/finance-tracker-ios/reportes-tendencia.png",
            alt: "Reports: income vs. expenses and balance trend over time",
          },
          {
            src: "/projects/finance-tracker-ios/reportes-perspectivas.png",
            alt: "Reports: spending by category, key metrics, and generated Insights",
          },
          {
            src: "/projects/finance-tracker-ios/transacciones.png",
            alt: "Transactions grouped by day with the net already calculated",
          },
          {
            src: "/projects/finance-tracker-ios/presupuestos.png",
            alt: "Budgets by category with cadence and remaining balance",
          },
          {
            src: "/projects/finance-tracker-ios/metas.png",
            alt: "Savings goals with automatically calculated monthly contribution",
          },
          {
            src: "/projects/finance-tracker-ios/nueva-transaccion.png",
            alt: "Log an expense in seconds: numeric keypad and one-tap categories",
          },
        ],
      },
      {
        slug: "idr-greenhouse",
        award: "Winner — TecNM State Contest · Aug 2021",
        title: "Smart IoT Greenhouses",
        desc: "Real-time IoT platform to automate and monitor hydroponic crops and precision agriculture: an ESP32 wired to the hydraulic system's sensors and actuators talks live to a web dashboard, so you don't have to stand in front of the greenhouse.",
        tech: ["ESP32 (C++)", "Socket.io", "Node.js / Express", "Vue.js"],
        features: [
          "Real-time sensor monitoring",
          "Nutrient tank level sensors",
          "Pump & servo control panel",
          "Fine-grained per-actuator configuration",
          "Automatic measurement history",
          "User accounts with JWT",
        ],
        detail: [
          "The ESP32 publishes live sensor readings and actuator state over WebSockets (Socket.io); the Node.js backend relays them to every connected client and, through an hourly scheduled job, saves a snapshot to the database to feed the history log.",
          "Device and settings routes are protected with JWT authentication, and the server applies HTTP security headers (Helmet) on top of Express — built to run unsupervised out in the field.",
        ],
        image: {
          src: "/projects/idr-greenhouse/dashboard.png",
          alt: "Dashboard: live sensors, device status, and control panels",
        },
        gallery: [
          {
            src: "/projects/idr-greenhouse/dashboard.png",
            alt: "Dashboard: live sensors, device status, and control panels",
          },
          {
            src: "/projects/idr-greenhouse/historial-mediciones.png",
            alt: "History of automatically logged measurements",
          },
          {
            src: "/projects/idr-greenhouse/config-servomotores.png",
            alt: "Servo configuration panel",
          },
          {
            src: "/projects/idr-greenhouse/editar-servomotor.png",
            alt: "Editing an individual servo's configuration",
          },
          {
            src: "/projects/idr-greenhouse/login.png",
            alt: "Login",
          },
          {
            src: "/projects/idr-greenhouse/crear-cuenta.png",
            alt: "New account sign-up",
          },
        ],
      },
    ],
  },
  stack: {
    kicker: "technical skills",
    title: "Tech stack",
    groups: [
      { name: "Languages", items: ["Swift", "TypeScript", "JavaScript", "PHP", "Java", "C#", "SQL"] },
      { name: "Mobile", items: ["SwiftUI", "Android (Java)"] },
      { name: "Backend", items: ["Node.js", "Express", "Laravel"] },
      { name: "Frontend", items: ["Vue.js", "Blade"] },
      { name: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "SQL Server"] },
      { name: "IoT & other", items: ["Arduino / ESP32", "Geolocation", "SDKs", "AI"] },
    ],
  },
  edu: {
    kicker: "education",
    title: "Education",
    items: [
      {
        tag: "Engineering",
        degree: "B.Eng. in Computer Science — Software Development",
        school: "Instituto Tecnológico de Torreón",
      },
      {
        tag: "Technical",
        degree: "Technician in Electronic Systems Maintenance",
        school: "CONALEP Coahuila",
      },
    ],
  },
  contact: {
    kicker: "contact",
    title: "Let’s work together.",
    subtitle: "Tell me about your project and we’ll be in touch shortly.",
    nameLabel: "YOUR NAME",
    emailLabel: "YOUR EMAIL",
    msgLabel: "MESSAGE",
    send: "Send message",
    sentTitle: "Message ready!",
    sentMsg: "Your email client opened with the message. If it didn’t, reach me via LinkedIn.",
  },
  footer: {
    built: "Software Engineer",
    top: "Back to top",
  },
};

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
    items: [
      {
        slug: "panini-2026-tracker",
        title: "Panini 2026 World Cup Album Tracker",
        desc: "Content coming soon.",
        tech: [],
        features: [],
      },
      {
        slug: "finance-tracker-ios",
        title: "Personal Finance App (iOS)",
        desc: "Content coming soon.",
        tech: [],
        features: [],
      },
      {
        slug: "idr-greenhouse",
        award: "Winner — TecNM State Contest · Aug 2021",
        title: "Smart IoT Greenhouses",
        desc: "A real-time IoT platform that automates monitoring and management of traditional and hydroponic greenhouses. Chip programming, sensors and actuators with a live web dashboard — designed to bring precision agriculture to rural areas.",
        tech: ["ESP32 / Arduino", "IoT", "Real-time Web", "Sensors & Actuators"],
        features: [
          "Real-time monitoring",
          "Connected sensors and actuators",
          "Chip programming (ESP32)",
          "Live web dashboard",
          "Automated irrigation & hydroponics",
          "Built for rural areas",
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

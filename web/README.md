# Sergio Rivera — Portfolio

Portfolio personal construido con Next.js (App Router + TypeScript), migrado
desde el prototipo original en `impactful-software-engineer-portfolio/`.

## Editar el contenido

Todo el texto del sitio (español e inglés) vive en `src/data/`, separado de
los componentes visuales:

- `src/data/content.es.ts` — contenido en español.
- `src/data/content.en.ts` — contenido en inglés.
- `src/data/content.types.ts` — forma tipada del contenido (`PortfolioContent`).

Para cambiar un texto (experiencia, stack, educación, proyecto, etc.) solo
edita el archivo del idioma correspondiente — no hace falta tocar ningún
componente `.tsx`.

Otros valores editables:

- `src/lib/links.ts` — URLs de LinkedIn/GitHub y correo de contacto.
- `src/components/sections/Marquee/Marquee.tsx` — lista de tecnologías del
  marquee (es la misma en ambos idiomas).

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros comandos:

```bash
npm run lint   # ESLint
npm run build  # build de producción
npm run start  # sirve el build de producción
```

## Docker

La app corre en un contenedor con el standalone server de Next.js:

```bash
docker compose up --build
```

o manualmente:

```bash
docker build -t srivera-portfolio-web .
docker run -p 3000:3000 srivera-portfolio-web
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
src/
├── app/            # layout, página principal y estilos globales
├── components/
│   ├── layout/     # Nav, Footer
│   ├── sections/   # Hero, About, Experience, Project, Stack, Education, Contact, Marquee
│   └── ui/         # piezas reutilizables: Reveal, AnimatedCounter, SectionKicker, Avatar
├── hooks/          # useTypingEffect, useRevealOnScroll, useAnimatedCounter
├── i18n/           # contexto de idioma (ES/EN) y detección inicial
├── data/           # contenido bilingüe tipado
└── lib/            # helpers (enlaces, construcción de mailto)
```

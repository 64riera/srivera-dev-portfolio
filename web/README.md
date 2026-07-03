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

## Testing

Pruebas unitarias/de componente con Jest + React Testing Library, y un
smoke test E2E con Playwright que levanta el mismo servidor standalone que
corre en Docker.

```bash
npm test              # unit/component tests
npm run test:watch    # modo watch
npm run test:coverage # con reporte de cobertura (umbral mínimo: 75%)
npm run test:e2e      # E2E con Playwright (compila y levanta el server real)
```

Los tests unitarios viven junto al archivo que prueban (`Nombre.test.ts(x)`).
Los E2E viven en `e2e/`. El workflow de GitHub Actions
(`.github/workflows/ci.yml`, en la raíz del repo) corre lint, build, unit
tests con cobertura y los E2E en cada pull request.

## Analíticas de visitas y links de reclutador

El sitio trackea visitas anónimas (tiempo en sitio, secciones vistas, dispositivo,
navegador, país aproximado) y permite generar links personalizados por
reclutador (`/r/<codigo>`) para saber si ya vieron el portafolio. Todo se
guarda en una base de datos [Turso](https://turso.tech) (libSQL, capa
gratuita) y se consulta desde un panel privado en `/dashboard`.

1. Crea una base de datos gratuita en Turso y copia `.env.example` a `.env`:

   ```bash
   cp .env.example .env
   ```

2. Rellena las variables en `.env`:
   - `TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN` — de tu base de datos en Turso.
   - `DASHBOARD_PASSWORD` — la contraseña con la que entras a `/dashboard`.
   - `DASHBOARD_SESSION_SECRET` — cualquier cadena aleatoria larga (firma la
     cookie de sesión del panel).
   - `SITE_URL` — la URL pública real del sitio (ej. `https://tudominio.com`).
     **Necesaria en producción**: el servidor standalone de Next, por
     seguridad, no confía en el header `Host` de la petición para construir
     redirects — sin `SITE_URL`, `/r/<codigo>` y `/dashboard` redirigirían a
     un origen interno (`0.0.0.0`) en vez del dominio real, perdiendo las
     cookies de tracking/sesión en el camino.

Sin `TURSO_DATABASE_URL`/`TURSO_AUTH_TOKEN` el sitio sigue funcionando, pero
el tracking escribe a un archivo SQLite local (`.data/analytics.db`, ignorado
por git) en vez de Turso — útil para probar todo el flujo en local sin crear
una cuenta, pero se pierde si no hay un volumen persistente al desplegar en
Docker. Sin `DASHBOARD_PASSWORD`/`DASHBOARD_SESSION_SECRET`, `/dashboard`
simplemente no deja iniciar sesión.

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
e2e/                # specs E2E de Playwright
src/
├── app/            # layout, página principal, rutas de proyectos, dashboard y estilos globales
├── components/
│   ├── analytics/  # VisitorTracker (tracking anónimo del lado del cliente)
│   ├── dashboard/  # piezas del panel /dashboard (stats, tabla de links, forms)
│   ├── layout/     # Nav, Footer
│   ├── projects/   # header y cuerpo de las páginas de detalle /projects/[slug]
│   ├── sections/   # Hero, About, Experience, Project, Stack, Education, Contact, Marquee
│   └── ui/         # piezas reutilizables: Reveal, AnimatedCounter, SectionKicker, Avatar
├── hooks/          # useTypingEffect, useRevealOnScroll, useAnimatedCounter
├── i18n/           # contexto de idioma (ES/EN) y detección inicial
├── data/           # contenido bilingüe tipado
├── lib/
│   ├── analytics/  # UA parsing, geo-IP, cookies de tracking
│   ├── auth/       # sesión firmada del panel de analíticas
│   └── db/         # cliente Turso/libSQL, esquema y queries
├── middleware.ts   # protege /dashboard y /api/admin/*
└── test-utils/     # render con providers y mock de IntersectionObserver
```

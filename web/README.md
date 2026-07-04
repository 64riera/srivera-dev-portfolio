# Sergio Rivera — Portfolio

Portfolio personal construido con Next.js (App Router + TypeScript), migrado
desde el prototipo original en `impactful-software-engineer-portfolio/`.

## Editar el contenido

Todo el texto del sitio (español e inglés) y los proyectos con sus imágenes
se administran desde **Notion** — ver [Contenido desde Notion
(CMS)](#contenido-desde-notion-cms) más abajo. No hace falta tocar código ni
hacer deploy para cambiar un texto, agregar un proyecto o subir una captura
nueva.

- `src/data/content.types.ts` — forma tipada del contenido (`PortfolioContent`),
  el contrato que respeta tanto Notion como el contenido de respaldo.
- `src/data/fallbackContent.es.ts` / `fallbackContent.en.ts` — copia estática
  de respaldo: se usa si Notion no está configurado o no responde, para que
  el sitio nunca se quede en blanco por una falla del CMS.
- `src/lib/notion/` — capa que lee las bases de datos de Notion y arma el
  contenido; ver `getPortfolioContent()` en `src/lib/notion/content.ts`.

Otros valores editables directamente en código:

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

## Contenido desde Notion (CMS)

Todo el copy del sitio (Hero, About, Experiencia, Stack, Educación, Contacto,
Nav, Footer) y los proyectos (con su thumbnail y galería de imágenes) viven
en 5 bases de datos de Notion. El sitio las lee al renderizar, cachea el
resultado y solo vuelve a pedirlas cuando expira el cache o se pulsa
"Actualizar contenido" en `/dashboard`.

1. Crea una integración interna en <https://www.notion.so/my-integrations>
   y copia su token (`NOTION_API_KEY`).
2. Crea 5 bases de datos en Notion — **Site Copy**, **Projects**,
   **Experience Roles**, **Stack Groups**, **Education Items** — con las
   propiedades que espera cada una (ver los módulos en `src/lib/notion/`
   para la lista exacta de propiedades por base: `siteCopy.ts`,
   `projects.ts`, `experience.ts`, `stack.ts`, `education.ts`).
3. Comparte cada base con tu integración (`···` → `Add connections`) y copia
   el id de 32 caracteres de la URL de cada una en `.env`
   (`NOTION_SITE_COPY_DATABASE_ID`, etc.).
4. Crea un Blob Store en tu proyecto de Vercel (`Storage` → `Create Database`
   → `Blob`, gratuito en el plan Hobby para este volumen de imágenes) y copia
   `BLOB_READ_WRITE_TOKEN` a `.env`. Las imágenes que subas en Notion (URLs
   firmadas que expiran en ~1h) se descargan y resuben aquí para quedar con
   una URL pública estable que `next/image` puede optimizar.
5. Semilla las 5 bases con el contenido actual del sitio (para no tener que
   volver a escribirlo a mano):

   ```bash
   npm run seed:notion
   ```

Si `NOTION_API_KEY` o cualquier `NOTION_*_DATABASE_ID` falta o Notion no
responde, el sitio sirve automáticamente el contenido de respaldo
(`src/data/fallbackContent.es.ts` / `.en.ts`) en vez de romperse.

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
├── data/           # tipos de contenido + copia de respaldo (fallbackContent)
├── lib/
│   ├── analytics/  # UA parsing, geo-IP, cookies de tracking
│   ├── auth/       # sesión firmada del panel de analíticas
│   ├── db/         # cliente Turso/libSQL, esquema y queries
│   └── notion/     # lee las 5 bases de Notion y arma PortfolioContent
├── proxy.ts        # protege /dashboard y /api/admin/*
└── test-utils/     # render con providers y mock de IntersectionObserver
scripts/
└── seed-notion.ts  # migra fallbackContent → las bases de datos de Notion
```

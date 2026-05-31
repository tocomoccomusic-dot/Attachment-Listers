# GAMAN Ferretería y Corralón — Sitio Web

E-commerce y sitio institucional para GAMAN Ferretería y Corralón, Neuquén, Argentina.
Estructura y páginas inspiradas en ferromundo.com.ar, con identidad visual 100% GAMAN.

## Run & Operate

- `pnpm --filter @workspace/ferromundo run dev` — corre el frontend (se gestiona via workflow)
- `pnpm --filter @workspace/api-server run dev` — corre el API server (port 5000)
- `pnpm run typecheck` — typecheck completo
- `pnpm run build` — typecheck + build

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite 7 + Tailwind CSS v4
- Routing: Wouter
- UI: Radix UI primitives + shadcn/ui components
- Fonts: Bebas Neue (títulos, sustituye Inkferno) + Barlow (cuerpo, sustituye Erigo)
- No backend — todo mock data en `mockData.ts`

## Marca GAMAN

- **Rojo** `#BC1410` — color primario (botones, badges, acentos)
- **Negro** `#0C0D0D` — fondo oscuro (header nav, footers, page headers)
- **Bordó** `#491817` — secundario (banners, CTA sections)
- **Gris** `#A09B9B` — neutro (textos secundarios, fondos suaves)
- Logo: `attached_assets/Screenshot_2026-05-16_at_21-48-45_...png`
- Banner Promos: `attached_assets/708854094_...jpeg`
- Instagram: @gamanneuquen

## Mapa de Sitio (12 páginas)

| Ruta | Página |
|------|--------|
| `/` | Home — Hero, Categorías, Productos, Promos, Marcas |
| `/ofertas` | Catálogo con filtros por categoría y ordenamiento |
| `/sucursales` | 3 sedes con mapas embed, horarios y WhatsApp |
| `/contacto` | Formulario + info de contacto + WhatsApp CTA |
| `/trabaja` | Formulario de postulación laboral con upload de CV |
| `/servicio-tecnico` | Landing STIHL autorizado con servicios y taller |
| `/faq` | Preguntas frecuentes con pasos de compra + accordion |
| `/terminos` | Términos y condiciones |
| `/politicas-devolucion` | Políticas de devolución con proceso paso a paso |
| `/privacidad` | Política de privacidad (Ley 25.326) con accordion |
| `/derechos-datos` | Derechos ARCO + formulario de solicitud |
| `/arrepentimiento` | Botón de arrepentimiento (Res. 424/2020) |

## Where things live

- `artifacts/ferromundo/src/` — todo el frontend
- `artifacts/ferromundo/src/data/mockData.ts` — productos, sucursales, FAQ mock
- `artifacts/ferromundo/src/components/layout/` — Header, Footer y componentes layout
- `artifacts/ferromundo/src/pages/` — todas las páginas
- `artifacts/ferromundo/src/index.css` — tema GAMAN (CSS custom properties)
- `attached_assets/` — logo, banner promos, screenshots

## Architecture decisions

- Sin backend: todos los datos vienen de `mockData.ts`. Para conectar WooCommerce o similar en el futuro, reemplazar los mocks con hooks React Query que apunten al API server.
- Colores GAMAN usados como hex directamente (`#BC1410`, `#0C0D0D`, `#491817`) en lugar de variables CSS para mayor claridad y robustez.
- `gaman-heading` class aplica Bebas Neue a los títulos de sección en toda la app.
- WhatsApp integrado en header, footer, sucursales, producto y servicio técnico.

## User preferences

- Siempre usar los colores y marca de GAMAN (Rojo #BC1410, Negro #0C0D0D, Bordó #491817, Gris #A09B9B).
- Estructura de páginas basada en ferromundo.com.ar.
- Contenido en español argentino.
- No usar `@workspace/api-client-react` — datos desde mockData.ts.

## Gotchas

- `PORT` y `BASE_PATH` son requeridos por vite.config.ts — solo ejecutar via workflow, nunca `pnpm dev` directo.
- Logo requiere `brightness-0 invert` cuando se usa sobre fondos oscuros.
- Los mapas embed en Sucursales usan coordenadas aproximadas — reemplazar con URLs reales de Google Maps de cada sucursal.

## Pointers

- Ver `pnpm-workspace` skill para estructura del workspace y TypeScript.

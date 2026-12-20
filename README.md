# Nuarz

Tienda online de Nuarz: indumentaria con identidad propia, nacida en la cultura pop.

> Una oscuridad que brilla.

## Estado

Proyecto en construcción. Cada cambio entra por un Pull Request con su explicación y una vista previa.

## Tecnología

- **Next.js + React + TypeScript**: la aplicación web.
- **Tailwind CSS**: estilos. Los colores y fuentes de Nuarz están en `src/app/globals.css`.
- **Cloudflare Workers** (vía el adaptador OpenNext): publicación de la web.
- Más adelante: **Supabase** (base de datos) y **Mercado Pago** (cobros).

## Comandos

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Levanta la web en la computadora para desarrollar |
| `npm run build` | Arma la versión de producción de Next.js |
| `npm run preview` | Arma y prueba la web como corre en Cloudflare |
| `npm run deploy` | Publica en producción (lo hace Cloudflare solo al unir a `main`) |
| `npm run upload` | Sube una versión de prueba sin publicarla (vistas previas de ramas) |

## Publicación en Cloudflare (Workers Builds)

Configuración del proyecto conectado al repo:

- Comando de build: `npx opennextjs-cloudflare build`
- Comando de deploy (rama `main`): `npx opennextjs-cloudflare deploy`
- Comando de deploy para otras ramas: `npx opennextjs-cloudflare upload`

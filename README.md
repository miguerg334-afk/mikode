# Mikode

Landing de Mikode en Astro: webs, automatizaciones, contacto directo por Gmail y WhatsApp. Modo oscuro, Magic Rings en el hero y Profile Card del asistente.

## Desarrollo

Requiere Node.js 24.

```bash
npm ci
npm run dev
```

## Vercel

Importa este repositorio en Vercel. La configuración está en `vercel.json`:

- Framework: Astro
- Instalación: `npm ci`
- Build: `npm run build`
- Salida: `dist`
- Node.js: 24.x

Es un sitio estático: no requiere adaptador, base de datos ni variables de entorno.

## Build local

```bash
npm run build
npm run preview
```

Los enlaces de contacto abren Gmail o preparan una conversación en WhatsApp; no se envían mensajes automáticamente.

Las imágenes del robot fueron generadas para Mikode. Las capturas de proyectos proceden del portafolio de Miguel Guerrero. Las adaptaciones de React Bits conservan sus atribuciones y licencia en `THIRD_PARTY_NOTICES.md` y `vendor/`.

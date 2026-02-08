# Mi Portafolio Profesional - Rosnelis Silva

Este es un portafolio web moderno, elegante y minimalista diseñado para una desarrolladora Junior Full Stack.

## Tecnologías Utilizadas

- **Framework:** Next.js 14
- **Estilos:** Tailwind CSS
- **Animaciones:** Framer Motion
- **Iconos:** Lucide React
- **Lenguaje:** TypeScript

## Características

- **Diseño Estético:** Paleta de colores Rose Gold y tonos neutros.
- **Responsivo:** Optimizado para dispositivos móviles y escritorio.
- **Animaciones Suaves:** Fondos con movimiento y efectos de entrada al hacer scroll.
- **Secciones:** Inicio, Sobre Mí, Habilidades, Proyectos y Contacto.

## Cómo desplegar este portafolio (GRATIS)

### Opción 1: Vercel (Recomendado)

Vercel es el creador de Next.js y ofrece la forma más fácil y rápida de desplegar tu portafolio de forma gratuita.

1. Sube tu código a un repositorio en **GitHub**.
2. Ve a [vercel.com](https://vercel.com/) e inicia sesión con tu cuenta de GitHub.
3. Haz clic en **"Add New"** > **"Project"**.
4. Selecciona tu repositorio del portafolio.
5. Haz clic en **"Deploy"**.
6. ¡Listo! Vercel te dará una URL (ej: `tu-nombre.vercel.app`) y actualizará el sitio automáticamente cada vez que hagas un `git push`.

### Opción 2: GitHub Pages

Para usar GitHub Pages con Next.js, se recomienda usar una "Static Site Generation" (SSG).

1. Abre `next.config.mjs` (o `.js`) y añade:
   ```js
   const nextConfig = {
     output: 'export',
   };
   ```
2. Ejecuta `npm run build`. Esto creará una carpeta `out`.
3. Puedes configurar una GitHub Action para que despliegue automáticamente el contenido de la carpeta `out` a la rama `gh-pages`.

## Personalización

- **Imagen de Perfil:** Reemplaza el archivo `public/profile.png` con tu propia foto.
- **Información:** Los textos principales se encuentran en `src/app/page.tsx` y en los componentes dentro de `src/components/`.
- **Proyectos:** Puedes añadir tus propios proyectos editando el componente `Projects.tsx`.

## Instalación Local

Si quieres trabajar en él localmente:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

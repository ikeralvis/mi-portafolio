import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Iker Alvis Veloso - Portfolio',
    short_name: 'Iker Alvis',
    description: 'Portfolio de Iker Alvis Veloso, Liferay Frontend Developer en Ayesa Digital (React, Next.js, TypeScript, Liferay)',
    lang: 'es',
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    categories: ['portfolio', 'developer', 'technology'],
    background_color: '#f2f0eb',
    theme_color: '#121211',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}

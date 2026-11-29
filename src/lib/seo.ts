/**
 * Single source of truth for site-identity constants used across
 * generateMetadata (layout.tsx), JSON-LD (JsonLd.tsx), sitemap.ts and
 * robots.ts — avoids the URL/name drifting out of sync between files.
 */
export const SITE_URL = 'https://ikeralvis.vercel.app';

// Full legal/display name — used for og:site_name and JSON-LD `name` so
// Google and social previews show "Iker Alvis Veloso", not a shortened
// or platform-derived name (e.g. "Vercel").
export const SITE_NAME = 'Iker Alvis Veloso';

// Bump when the page content really changes: feeds the sitemap's lastmod
// and the JSON-LD dateModified.
export const LAST_UPDATED = '2026-11-29';

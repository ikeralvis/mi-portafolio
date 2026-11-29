import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { LAST_UPDATED, SITE_URL } from '@/lib/seo';
import { portfolioData } from '@/data/portfolio';

const localeUrl = (locale: string) =>
  locale === routing.defaultLocale ? SITE_URL : `${SITE_URL}/${locale}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l)]));

  // Image sitemap entries help the portrait and project screenshots
  // show up in Google Images.
  const images = [
    portfolioData.personal.photo,
    ...portfolioData.projects.flatMap((p) => (p.image ? [p.image] : [])),
  ].map((src) => `${SITE_URL}${src}`);

  return routing.locales.map((locale) => ({
    url: localeUrl(locale),
    lastModified: new Date(LAST_UPDATED),
    changeFrequency: 'monthly',
    priority: locale === routing.defaultLocale ? 1 : 0.9,
    alternates: { languages: { ...languages, 'x-default': SITE_URL } },
    images,
  }));
}

import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';

export const alt = 'Iker Alvis Veloso · Liferay Frontend Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Inter Tight from Google Fonts as TTF (satori can't read woff2). */
async function loadFont(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@${weight}&display=swap`,
      { headers: { 'User-Agent': 'Mozilla/4.0' } },
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/** Social preview in the site's own look: paper ground, giant name. */
export default async function OpengraphImage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });
  const [bold, medium] = await Promise.all([loadFont(700), loadFont(500)]);

  const fonts = [
    ...(bold ? [{ name: 'Inter Tight', data: bold, weight: 700 as const, style: 'normal' as const }] : []),
    ...(medium ? [{ name: 'Inter Tight', data: medium, weight: 500 as const, style: 'normal' as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#f2f0eb',
          color: '#121211',
          fontFamily: 'Inter Tight',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 190, fontWeight: 700, letterSpacing: '-0.055em', lineHeight: 0.86 }}>Iker</div>
          <div style={{ display: 'flex', fontSize: 190, fontWeight: 700, letterSpacing: '-0.055em', lineHeight: 0.86 }}>
            Alvis<span style={{ color: '#0957b8' }}>.</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 48 }}>
          <div style={{ fontSize: 34, fontWeight: 500, lineHeight: 1.25, maxWidth: 760, letterSpacing: '-0.02em' }}>
            {t('lead')}
          </div>
          <div style={{ fontSize: 26, fontWeight: 500, color: '#55534e' }}>ikeralvis.vercel.app</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}

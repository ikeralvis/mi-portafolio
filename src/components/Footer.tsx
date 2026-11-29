'use client';

import { useTranslations } from 'next-intl';
import { portfolioData } from '@/data/portfolio';
import ShareLinks from '@/components/ShareLinks';

const NAV = ['home', 'projects', 'experience', 'education', 'stack', 'certifications', 'contact'] as const;

/** A designed close: links, share, and the name returning at full width. */
export default function Footer() {
  const tNav = useTranslations('nav');
  const tFooter = useTranslations('footer');

  return (
    <footer className="overflow-hidden bg-ink pb-6 text-paper">
      <div className="frame">
        <div className="flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
          <nav aria-label={tNav('footerNav')}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {NAV.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="link-grow opacity-80 hover:opacity-100">
                    {tNav(id)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ShareLinks />
        </div>
        <p aria-hidden className="display select-none text-[clamp(3.5rem,24vw,23rem)] whitespace-nowrap leading-[0.8] opacity-95">
          Iker Alvis
        </p>
        <p className="mt-6 text-sm opacity-70">
          © 2026 {portfolioData.personal.name}. {tFooter('rights')}.
        </p>
      </div>
    </footer>
  );
}

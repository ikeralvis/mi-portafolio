'use client';

import { useTranslations } from 'next-intl';
import LanguageSwitch from './LanguageSwitch';
import ThemeToggle from './ThemeToggle';

const LINKS = ['projects', 'experience', 'about', 'contact'] as const;

/**
 * Floating pill navigation (solid ink, no glass). Always visible: no
 * hide-on-scroll, so it never flickers.
 */
export default function Nav() {
  const t = useTranslations('nav');

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label={t('menu')}
        className="flex items-center gap-1 rounded-full bg-ink p-1.5 pl-5 text-paper"
      >
        <a href="#home" className="mr-2 font-bold tracking-tight sm:mr-4">
          Iker<span aria-hidden className="text-accent">.</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((id) => (
            <li key={id}>
              <a
                href={`#${id === 'about' ? 'intro' : id}`}
                className="rounded-full px-3 py-2 text-sm font-medium opacity-75 transition-opacity hover:opacity-100"
              >
                {t(id)}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full px-3 py-2 text-sm font-medium opacity-75 transition-opacity hover:opacity-100 md:hidden"
        >
          {t('contact')}
        </a>
        <LanguageSwitch />
        <ThemeToggle />
      </nav>
    </header>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import { portfolioData } from '@/data/portfolio';
import { getIconForTech } from '@/lib/techIcons';
import Reveal from '@/components/Reveal';

/** Stack: one box per category, each technology as a small tile. */
export default function Stack() {
  const t = useTranslations('about');

  return (
    <section id="stack" aria-labelledby="stack-title" className="frame section">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h2 id="stack-title" className="h2">
            {t('title')}
          </h2>
        </Reveal>
        <Reveal order={1} className="lg:col-span-5">
          <p className="max-w-md text-ink-2">{t('description')}</p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.stack.map((category, i) => (
          <Reveal key={category.id} order={i % 3} className="bg-paper-2 p-6 md:p-8">
            <h3 className="text-2xl font-semibold tracking-tight">{t(`stackLabels.${category.id}`)}</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {category.technologies.map((tech) => {
                const data = getIconForTech(tech);
                const Icon = data?.icon;
                return (
                  <li
                    key={tech}
                    className="flex items-center gap-2 rounded-full bg-paper px-3.5 py-2 text-[0.95rem] font-medium transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    {Icon && <Icon aria-hidden className="h-4 w-4 shrink-0" style={{ color: data.color }} />}
                    {tech}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

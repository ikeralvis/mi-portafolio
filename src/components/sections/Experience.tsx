'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import Reveal from '@/components/Reveal';

const strong = { strong: (chunks: ReactNode) => <strong className="font-semibold">{chunks}</strong> };

type Entry = (typeof portfolioData.experience)[number];

function Bullets({ path }: { path: string }) {
  const t = useTranslations('experience');
  const items = t.raw(path) as string[];
  return (
    <ul className="mt-4 space-y-3">
      {items.map((_, i) => (
        <li key={i} className="grid grid-cols-[1rem_1fr] gap-2">
          <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{t.rich(`${path}.${i}`, strong)}</span>
        </li>
      ))}
    </ul>
  );
}

function Row({ entry, index }: { entry: Entry; index: number }) {
  const t = useTranslations('experience');
  const company = t(`${entry.id}.company`);

  return (
    <Reveal
      as="article"
      order={index}
      className="grid gap-6 bg-paper-2 p-6 md:grid-cols-12 md:gap-8 md:p-10"
    >
      <header className="md:col-span-4">
        <div className="flex items-center gap-4">
          {entry.companyLogo && (
            <div className="h-14 w-14 shrink-0 overflow-hidden bg-white p-2">
              <Image src={entry.companyLogo} alt="" width={56} height={56} className="h-full w-full object-contain" />
            </div>
          )}
          <h3 className="h3 text-[clamp(1.5rem,2.4vw,2.25rem)]">{company}</h3>
        </div>
      </header>

      <div className="space-y-8 md:col-span-8">
        {entry.roleIds ? (
          entry.roleIds.map((roleId) => (
            <div key={roleId}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-xl font-semibold">{t(`${entry.id}.roles.${roleId}.position`)}</span>
                <span className="text-ink-2">{t(`${entry.id}.roles.${roleId}.period`)}</span>
              </p>
              <Bullets path={`${entry.id}.roles.${roleId}.bullets`} />
            </div>
          ))
        ) : (
          <div>
            <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-xl font-semibold">{t(`${entry.id}.position`)}</span>
              <span className="text-ink-2">{t(`${entry.id}.period`)}</span>
            </p>
            <Bullets path={`${entry.id}.bullets`} />
          </div>
        )}
      </div>
    </Reveal>
  );
}

function TimelineSection({ type }: { type: Entry['type'] }) {
  const t = useTranslations('experience');
  const id = type === 'work' ? 'experience' : 'education';
  const entries = portfolioData.experience.filter((e) => e.type === type);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="frame section">
      <Reveal>
        <h2 id={`${id}-title`} className="h2">
          {t(type === 'work' ? 'title' : 'educationTitle')}
        </h2>
      </Reveal>
      <div className="mt-14 space-y-4">
        {entries.map((entry, i) => (
          <Row key={entry.id} entry={entry} index={i} />
        ))}
      </div>
    </section>
  );
}

export default function Experience() {
  return <TimelineSection type="work" />;
}

export function Education() {
  return <TimelineSection type="education" />;
}

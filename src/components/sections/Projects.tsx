'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { getIconForTech } from '@/lib/techIcons';
import Reveal from '@/components/Reveal';

type Project = (typeof portfolioData.projects)[number];

function TechList({ items, limit }: { items: string[]; limit?: number }) {
  const shown = limit ? items.slice(0, limit) : items;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-2">
      {shown.map((tech) => {
        const data = getIconForTech(tech);
        const Icon = data?.icon;
        return (
          <li key={tech} className="flex items-center gap-1.5">
            {Icon && <Icon aria-hidden className="h-3.5 w-3.5" style={{ color: data.color }} />}
            {tech}
          </li>
        );
      })}
      {limit && items.length > limit && <li>+{items.length - limit}</li>}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  const t = useTranslations('projects');
  return (
    <div className="flex flex-wrap gap-2">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary group px-4 py-2.5 text-sm"
          aria-label={`${t('viewDemo')}: ${project.name}`}
        >
          {t('viewDemoShort')}
          <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-quiet px-4 py-2.5 text-sm"
          aria-label={`${t('viewRepo')}: ${project.name}`}
        >
          <Code2 aria-hidden className="h-4 w-4" />
          {t('viewCode')}
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const t = useTranslations('projects');
  const thesis = portfolioData.projects.find((p) => p.highlight);
  const rest = portfolioData.projects.filter((p) => !p.highlight);

  return (
    <section id="projects" aria-labelledby="projects-title" className="frame section">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h2 id="projects-title" className="h2">
            {t('title')}
          </h2>
        </Reveal>
        <Reveal order={1} className="lg:col-span-5">
          <p className="max-w-md text-ink-2">{t('description')}</p>
        </Reveal>
      </div>

      {thesis && (
        <article className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-8" aria-labelledby="thesis-title">
          <Reveal order={0} className="group relative aspect-[16/10] overflow-hidden bg-paper-2 lg:col-span-7">
            {thesis.image && (
              <Image
                src={thesis.image}
                alt={`${thesis.name}: ${t('thesisProject')}`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.04]"
              />
            )}
          </Reveal>
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <Reveal order={1}>
              <h3 id="thesis-title" className="display text-[clamp(3.5rem,8vw,7.5rem)]">
                {thesis.name}
              </h3>
              <p className="mt-4 text-xl font-semibold text-accent">{t('thesisGrade')}</p>
              <p className="mt-6">{t(`items.${thesis.id}.description`)}</p>
            </Reveal>
            <Reveal order={2} className="space-y-6">
              <TechList items={thesis.technologies} />
              <Links project={thesis} />
            </Reveal>
          </div>
        </article>
      )}

      <h3 className="sr-only">{t('more')}</h3>
      <ol className="mt-24 space-y-20 md:space-y-28">
        {rest.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={project.id} className="group grid items-center gap-6 md:grid-cols-12 md:gap-10">
              <Reveal
                className={`relative aspect-[16/10] overflow-hidden bg-paper-2 md:col-span-6 ${flip ? 'md:order-last' : ''}`}
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt={`${project.name}: ${t('viewDemo')}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.03]"
                  />
                )}
              </Reveal>
              <Reveal order={1} className="md:col-span-6">
                <p aria-hidden className="text-sm font-semibold text-ink-2 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h4 className="h3 mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  {project.name}
                  {project.inDevelopment && (
                    <span className="text-sm font-medium tracking-normal text-ink-2">{t('inDevelopment')}</span>
                  )}
                </h4>
                <p className="mt-4 max-w-[60ch]">{t(`items.${project.id}.description`)}</p>
                <div className="mt-6">
                  <TechList items={project.technologies} />
                </div>
                <div className="mt-6">
                  <Links project={project} />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import Reveal from '@/components/Reveal';

export default function Certifications() {
  const t = useTranslations('certifications');

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="frame section">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h2 id="certifications-title" className="h2">
            {t('title')}
          </h2>
        </Reveal>
        <Reveal order={1} className="lg:col-span-5">
          <p className="max-w-md text-ink-2">{t('description')}</p>
        </Reveal>
      </div>

      <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        {portfolioData.certifications.map((cert, i) => {
          const description = t.has(`items.${cert.id}.description`) ? t(`items.${cert.id}.description`) : null;
          const Tag = cert.url ? 'a' : 'div';
          return (
            <Reveal as="li" key={cert.id} order={i % 2} className={`min-w-0 ${i === 0 ? 'md:col-span-2' : ''}`}>
              <Tag
                {...(cert.url ? { href: cert.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full items-start gap-4 bg-paper-2 p-5 sm:gap-5 sm:p-6 transition-colors duration-300 hover:bg-paper-3 md:p-8"
              >
                {cert.logo && (
                  <div className="h-14 w-14 shrink-0 bg-white p-2.5">
                    <Image src={cert.logo} alt="" width={56} height={56} className="h-full w-full object-contain" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className={`font-semibold tracking-tight ${i === 0 ? 'text-3xl md:text-4xl' : 'text-xl'}`}>
                    {t(`items.${cert.id}.title`)}
                  </h3>
                  <p className="mt-1 text-ink-2">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ''}
                  </p>
                  {description && <p className="mt-3 max-w-[60ch]">{description}</p>}
                  {cert.credentialId && (
                    <p className="mt-3 truncate text-sm text-ink-2" title={cert.credentialId}>
                      {t('credentialId')}: {cert.credentialId}
                    </p>
                  )}
                </div>
                {cert.url && (
                  <ArrowUpRight
                    aria-label={t('viewCredential')}
                    className="h-6 w-6 shrink-0 text-ink-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                )}
              </Tag>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

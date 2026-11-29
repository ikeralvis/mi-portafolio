'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Trophy } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import Reveal from '@/components/Reveal';

/**
 * OA6 for University (IBM Consulting). The photos lead; the strip drifts
 * sideways with the scroll, then the story and what we won.
 */
export default function Awards() {
  const t = useTranslations('projects.competition');
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['4%', '-8%']);
  const highlights = t.raw('highlights') as string[];
  const [main, ...others] = portfolioData.competitionPhotos;

  return (
    <section id="awards" aria-labelledby="awards-title" className="section overflow-hidden bg-paper-2">
      <div className="frame">
        <Reveal>
          <h2 id="awards-title" className="h2">
            {t('heading')}
          </h2>
        </Reveal>
      </div>

      <div ref={ref} className="mt-14">
        <motion.div
          style={{ x }}
          className="frame grid grid-cols-2 gap-3 md:h-[min(72vh,660px)] md:grid-cols-12 md:grid-rows-2 md:gap-4"
        >
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden bg-paper-3 md:col-span-7 md:row-span-2 md:aspect-auto">
            <Image src={main} alt={t('photoAlt')} fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover" />
          </div>
          {others.map((src) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden bg-paper-3 md:col-span-5 md:aspect-auto">
              <Image src={src} alt={t('photoAlt')} fill sizes="(max-width: 768px) 50vw, 40vw" className="object-cover" />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="frame mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <h3 className="h3">{t('title')}</h3>
          <p className="mt-3 font-semibold text-accent">{t('organizer')}</p>
          <p className="mt-6 max-w-[65ch]">{t('description')}</p>
        </Reveal>
        <ul className="grid content-start gap-5 lg:col-span-5">
          {highlights.map((item, i) => (
            <Reveal as="li" key={item} order={i + 1} className="text-[clamp(1.25rem,1.8vw,1.6rem)] font-semibold leading-snug tracking-tight">
              {i === 0 && <Trophy aria-hidden className="mr-2 inline h-6 w-6 -translate-y-0.5 text-accent" />}
              {item}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

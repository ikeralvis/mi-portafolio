'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Reveal from '@/components/Reveal';

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </>
  );
}

/**
 * "Sobre mí": a statement whose words light up one by one as it scrolls
 * through the viewport, next to the facts that back it up.
 */
export default function Intro() {
  const t = useTranslations('intro');
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });

  const words = t('statement').split(' ');
  const facts = t.raw('facts') as { label: string; value: string }[];

  return (
    <section id="intro" aria-labelledby="intro-title" className="frame section">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="intro-title" className="h2">
              {t('title')}
            </h2>
          </Reveal>
          <p ref={ref} className="statement mt-10 max-w-[44ch]">
            {reduce
              ? t('statement')
              : words.map((word, i) => (
                  <Word key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                    {word}
                  </Word>
                ))}
          </p>
        </div>

        <dl className="grid self-end bg-paper-2 px-6 py-4 lg:col-span-5">
          {facts.map((fact, i) => (
            <Reveal key={fact.label} order={i} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 sm:grid-cols-[8rem_1fr]">
              <dt className="text-ink-2">{fact.label}</dt>
              <dd className="font-medium">{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

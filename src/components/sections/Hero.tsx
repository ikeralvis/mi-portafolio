'use client';

import { useRef, type CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '@/data/portfolio';

const delay = (s: number) => ({ '--line-delay': `${s}s` }) as CSSProperties;

export default function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const reduce = useReducedMotion();
  const photoRef = useRef<HTMLDivElement>(null);

  // The portrait drifts and scales slightly as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);

  const cv = locale === 'es' ? '/CV_Iker_Es.pdf' : '/CV_Iker_En.pdf';

  return (
    <section id="home" className="frame relative pt-28 pb-16 md:pt-32 lg:min-h-svh">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col justify-between lg:col-span-7">
          <h1 className="display">
            <span className="mask-line">
              <span style={delay(0)}>Iker</span>
            </span>
            <span className="mask-line">
              <span style={delay(0.08)}>Alvis</span>
            </span>
          </h1>

          <div className="mt-10 max-w-xl lg:mt-16">
            <p className="statement fade-in" style={delay(0.3)}>
              {t('lead')}
            </p>
            <div className="fade-in mt-8 flex flex-wrap items-center gap-3" style={delay(0.42)}>
              <a href="#projects" className="btn btn-primary group">
                {t('cta')}
                <ArrowDownRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a href={cv} download className="btn btn-quiet">
                <Download aria-hidden className="h-4 w-4" />
                {t('cv')}
              </a>
            </div>
            <ul className="fade-in mt-8 flex gap-5 text-ink-2" style={delay(0.5)}>
              <li>
                <a
                  href={portfolioData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="block transition-colors hover:text-ink"
                >
                  <FaGithub aria-hidden className="h-6 w-6" />
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="block transition-colors hover:text-ink"
                >
                  <FaLinkedin aria-hidden className="h-6 w-6" />
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.social.email}
                  aria-label="Email"
                  className="block transition-colors hover:text-ink"
                >
                  <Mail aria-hidden className="h-6 w-6" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          ref={photoRef}
          className="fade-in relative aspect-[4/5] w-full overflow-hidden bg-paper-2 lg:col-span-5 lg:self-end"
          style={delay(0.2)}
        >
          <motion.div style={{ y, scale }} className="absolute inset-0">
            <Image
              src={portfolioData.personal.photo}
              alt={t('photoAlt')}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

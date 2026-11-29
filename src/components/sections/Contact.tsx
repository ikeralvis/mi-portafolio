'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { Check, Copy, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '@/data/portfolio';
import Reveal from '@/components/Reveal';

export default function Contact() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const [copied, setCopied] = useState(false);

  const email = portfolioData.social.email.replace('mailto:', '');
  const cv = locale === 'es' ? '/CV_Iker_Es.pdf' : '/CV_Iker_En.pdf';

  const copy = () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-ink text-paper">
      <div className="frame">
        <Reveal>
          <h2 id="contact-title" className="display text-[clamp(4rem,14vw,14rem)]">
            {t('title')}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal order={1} className="lg:col-span-7">
            <a
              href={portfolioData.social.email}
              className="link-grow statement inline break-all font-semibold md:text-[clamp(1.75rem,3.2vw,3rem)]"
            >
              {email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="mt-6 flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-paper/20 active:scale-95"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'ok' : 'copy'}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
                  {copied ? t('copied') : t('copy')}
                </motion.span>
              </AnimatePresence>
            </button>
          </Reveal>
          <Reveal order={2} className="space-y-6 lg:col-span-5">
            <p className="max-w-md opacity-80">{t('description')}</p>
            <div className="flex flex-wrap gap-3">
              <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn bg-paper text-ink hover:bg-accent hover:text-accent-ink">
                <FaLinkedin aria-hidden className="h-4 w-4" />
                LinkedIn
              </a>
              <a href={portfolioData.social.github} target="_blank" rel="noopener noreferrer" className="btn bg-paper/10 hover:bg-paper/20">
                <FaGithub aria-hidden className="h-4 w-4" />
                GitHub
              </a>
              <a href={cv} download className="btn bg-paper/10 hover:bg-paper/20">
                <Download aria-hidden className="h-4 w-4" />
                {t('downloadCV')}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

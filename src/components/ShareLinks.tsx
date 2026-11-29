'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Check, Link2 } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { SITE_URL } from '@/lib/seo';

const linkClass =
  'flex h-10 w-10 items-center justify-center rounded-full bg-paper/10 transition-colors hover:bg-paper/20 active:scale-95';

export default function ShareLinks() {
  const t = useTranslations('share');
  const locale = useLocale();
  const [copied, setCopied] = useState(false);

  const url = locale === 'es' ? SITE_URL : `${SITE_URL}/${locale}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(t('text'));

  const copy = () => {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm opacity-70">{t('label')}</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('linkedin')}
        className={linkClass}
      >
        <FaLinkedin aria-hidden="true" className="h-4 w-4" />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('x')}
        className={linkClass}
      >
        <FaXTwitter aria-hidden="true" className="h-4 w-4" />
      </a>
      <a
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsapp')}
        className={linkClass}
      >
        <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
      </a>
      <button type="button" onClick={copy} aria-label={t('copy')} className={linkClass}>
        {copied ? (
          <Check aria-hidden="true" className="h-4 w-4 text-accent" />
        ) : (
          <Link2 aria-hidden="true" className="h-4 w-4" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? t('copy') : ''}
      </span>
    </div>
  );
}

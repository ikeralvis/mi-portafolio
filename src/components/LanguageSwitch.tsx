'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

export default function LanguageSwitch() {
  const locale = useLocale();
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === 'es' ? 'en' : 'es';

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className="h-9 rounded-full px-3 text-sm font-semibold uppercase transition-colors hover:bg-paper/15 active:scale-95"
      aria-label={t('changeLanguage')}
      lang={nextLocale}
    >
      {nextLocale}
    </button>
  );
}

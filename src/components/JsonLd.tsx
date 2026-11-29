import { getTranslations } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { portfolioData } from '@/data/portfolio';
import { LAST_UPDATED, SITE_NAME, SITE_URL } from '@/lib/seo';

/**
 * Structured data for Google (ProfilePage rich result) and AI crawlers:
 * the page is a ProfilePage whose main entity is the Person, who has
 * awards, credentials and authored projects.
 */
export default async function JsonLd({ locale }: Readonly<{ locale: Locale }>) {
  const t = await getTranslations({ locale });
  const pageUrl = locale === routing.defaultLocale ? SITE_URL : `${SITE_URL}/${locale}`;
  const personId = `${SITE_URL}/#person`;

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: portfolioData.personal.name,
    alternateName: 'Iker Alvis',
    givenName: 'Iker',
    familyName: 'Alvis Veloso',
    jobTitle: t('personal.role'),
    description: t('personal.bio'),
    url: SITE_URL,
    image: `${SITE_URL}${portfolioData.personal.photo}`,
    email: portfolioData.social.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bilbao',
      addressRegion: 'País Vasco',
      addressCountry: 'ES',
    },
    sameAs: [portfolioData.social.github, portfolioData.social.linkedin],
    worksFor: {
      '@type': 'Organization',
      name: 'Ayesa Digital',
      url: 'https://www.ayesa.com',
      sameAs: 'https://es.linkedin.com/company/ayesa/',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidad de Deusto',
      url: 'https://www.deusto.es',
      sameAs: 'https://es.linkedin.com/school/deusto/',
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Liferay Frontend Developer',
      occupationLocation: { '@type': 'City', name: 'Bilbao' },
      skills: portfolioData.stack.flatMap((c) => c.technologies).join(', '),
    },
    award: [
      `${t('projects.competition.title')}: ${t('projects.competition.organizer')}`,
      `${t('projects.thesisProject')} (TankGo): 9.9 / 10`,
    ],
    hasCredential: portfolioData.certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: t(`certifications.items.${cert.id}.title`),
      credentialCategory: 'certificate',
      recognizedBy: { '@type': 'Organization', name: cert.issuer },
      ...(cert.date ? { dateCreated: cert.date } : {}),
      ...(cert.url ? { url: cert.url } : {}),
    })),
    knowsLanguage: ['es', 'en', 'eu'],
    knowsAbout: [
      'Frontend Development',
      'Liferay DXP',
      'Liferay Client Extensions',
      'Web Accessibility',
      ...portfolioData.stack.flatMap((c) => c.technologies),
    ],
  };

  const projects = {
    '@type': 'ItemList',
    '@id': `${pageUrl}#projects`,
    name: t('projects.title'),
    itemListElement: portfolioData.projects.map((project, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.name,
        description: t(`projects.items.${project.id}.description`),
        author: { '@id': personId },
        keywords: project.technologies.join(', '),
        ...(project.demoUrl ? { url: project.demoUrl } : {}),
        ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
        ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
      },
    })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: ['Iker Alvis', 'Iker Alvis Portfolio'],
    inLanguage: routing.locales,
    author: { '@id': personId },
  };

  const profilePage = {
    '@type': 'ProfilePage',
    '@id': `${pageUrl}#page`,
    url: pageUrl,
    name: t('metadata.title'),
    description: t('metadata.description'),
    inLanguage: locale,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    dateModified: LAST_UPDATED,
    mainEntity: { '@id': personId },
    hasPart: { '@id': `${pageUrl}#projects` },
  };

  const jsonLd = { '@context': 'https://schema.org', '@graph': [profilePage, person, projects, website] };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  );
}

import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // OG images are generated per locale (/es/opengraph-image); keep them out
  // of the locale redirect so social crawlers get the PNG directly.
  matcher: ['/((?!api|_next|.*opengraph-image|.*\\..*).*)']
};

import type * as Api from 'utils/shapes/api-types';
import type { GetServerSideProps } from 'next';
import ROUTES from 'utils/vars/routes';
import { paths } from 'actions/paths';
import { getSiteUrl } from 'utils/server-config';
import { fetchPublic } from 'actions/server-render';
import { getSkipperHref, getYachtHref, localizedPath } from 'utils/url-helpers';

type PublicListings = Api.SitemapResponse;

const localizedUrls = (siteUrl: string, path: string) => {
  const english = `${siteUrl}${path}`;
  const greek = `${siteUrl}${localizedPath(path, 'el')}`;
  const alternates = [['en', english], ['el', greek], ['x-default', english]]
    .map(([language, url]) => `<xhtml:link rel="alternate" hreflang="${language}" href="${url}"/>`)
    .join('');
  return [english, greek].map(url => `<url><loc>${url}</loc>${alternates}</url>\n`).join('');
};

const PAGES = [ROUTES.HOME, ROUTES.SEARCH_SKIPPERS, ROUTES.SEARCH_YACHTS, ROUTES.LEGAL_TERMS, ROUTES.LEGAL_PRIVACY, ROUTES.LEGAL_COOKIES];

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return { notFound: true };
  try {
    const { skippers, yachts } = await fetchPublic<PublicListings>(paths.searchSitemap);
    const urls = [...PAGES, ...skippers.map(id => getSkipperHref(id)), ...yachts.map(id => getYachtHref(id))];
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.end(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls
        .map(path => localizedUrls(siteUrl, path))
        .join('')}</urlset>\n`
    );
  } catch (error) {
    console.error('The sitemap could not load the public listings:', error);
    res.statusCode = 503;
    res.end();
  }
  return { props: {} };
};

const SitemapPage = () => null;

export default SitemapPage;

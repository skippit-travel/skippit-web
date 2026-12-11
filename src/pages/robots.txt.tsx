import type { GetServerSideProps } from 'next';
import { getSiteUrl } from 'utils/server-config';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const siteUrl = getSiteUrl();
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end(`User-agent: *\nAllow: /\n${siteUrl && `\nSitemap: ${siteUrl}/sitemap.xml\n`}`);
  return { props: {} };
};

const RobotsPage = () => null;

export default RobotsPage;

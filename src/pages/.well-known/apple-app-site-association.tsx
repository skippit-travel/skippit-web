import type { GetServerSideProps } from 'next';
import { getAppleTeamId } from 'utils/server-config';

const APP_PATHS = [
  '/auth/verify/*',
  '/auth/forgot/change',
  '/trips',
  '/trips/*',
  '/messages',
  '/messages/*',
  '/business/bookings/*',
  '/business/messages',
  '/business/messages/*',
  '/profiles/*',
  '/yachts/*',
].flatMap(path => [path, `/el${path}`]);

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const teamId = getAppleTeamId();
  if (!teamId) return { notFound: true };
  res.setHeader('Content-Type', 'application/json');
  res.end(
    JSON.stringify({
      applinks: {
        details: [{ appIDs: [`${teamId}.gr.skippit.app`], components: APP_PATHS.map(path => ({ '/': path })) }],
      },
    })
  );
  return { props: {} };
};

const AppleAppSiteAssociationPage = () => null;

export default AppleAppSiteAssociationPage;

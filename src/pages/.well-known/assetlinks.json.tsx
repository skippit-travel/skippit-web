import type { GetServerSideProps } from 'next';
import { getAndroidFingerprints } from 'utils/server-config';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const fingerprints = getAndroidFingerprints();
  if (!fingerprints.length) return { notFound: true };
  res.setHeader('Content-Type', 'application/json');
  res.end(
    JSON.stringify([
      {
        relation: ['delegate_permission/common.handle_all_urls'],
        target: { namespace: 'android_app', package_name: 'gr.skippit.app', sha256_cert_fingerprints: fingerprints },
      },
    ])
  );
  return { props: {} };
};

const AssetLinksPage = () => null;

export default AssetLinksPage;

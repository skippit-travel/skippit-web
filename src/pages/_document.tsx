import Document, { Head, Html, Main, NextScript, type DocumentContext, type DocumentInitialProps } from 'next/document';
import { getPublicConfig } from 'utils/public-config';
import { getAnalyticsScript } from 'utils/gtm';
import getContentSecurityPolicy from 'utils/content-security-policy';

type Props = DocumentInitialProps & { nonce: string };

export default function SkippitDocument({ nonce }: Props) {
  const { googleAnalyticsId } = getPublicConfig();
  return (
    <Html>
      <Head nonce={nonce}>
        {googleAnalyticsId !== '' && <script nonce={nonce} dangerouslySetInnerHTML={{ __html: getAnalyticsScript(googleAnalyticsId) }} />}
      </Head>
      <body>
        <Main />
        <NextScript nonce={nonce} />
      </body>
    </Html>
  );
}

SkippitDocument.getInitialProps = async (context: DocumentContext) => {
  const nonce = crypto.randomUUID();
  context.res?.setHeader('Content-Security-Policy', getContentSecurityPolicy(nonce));
  return { ...(await Document.getInitialProps(context)), nonce };
};

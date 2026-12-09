import type { GetServerSideProps } from 'next';
import useI18n from 'i18n/use-i18n';
import type { SocialContext } from 'auth/auth-actions';
import AuthContainer from 'components/auth/auth-container';
import useSocialLanding from 'hooks/auth/use-social-landing';
import type { SocialProvider } from 'components/auth/social/social-attempts';

const PROVIDER_NAMES: Record<SocialProvider, string> = { google: 'Google', twitter: 'Twitter' };
const CONTEXT_MESSAGES: Record<SocialContext, string> = { login: 'auth.social.failed.login', link: 'auth.social.failed.link' };

type Props = { provider: SocialProvider; context: SocialContext };

const isProvider = (value: unknown): value is SocialProvider => typeof value === 'string' && Object.hasOwn(PROVIDER_NAMES, value);
const isContext = (value: unknown): value is SocialContext => typeof value === 'string' && Object.hasOwn(CONTEXT_MESSAGES, value);

export const getServerSideProps: GetServerSideProps<Props> = async ({ params }) => {
  const provider = params?.provider;
  const context = params?.context;
  if (!isProvider(provider) || !isContext(context)) return { notFound: true };
  return { props: { provider, context } };
};

const SocialLandingPage = ({ provider, context }: Props) => {
  const { t } = useI18n();
  const failed = useSocialLanding(provider, context);

  if (!failed) return null;
  return <AuthContainer title={t('auth.social.failed.title')} subtitle={t(CONTEXT_MESSAGES[context], { provider: PROVIDER_NAMES[provider] })} />;
};

export default SocialLandingPage;

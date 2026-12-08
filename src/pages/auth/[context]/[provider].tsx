import type { GetServerSideProps } from 'next';
import type { SocialContext } from 'auth/auth-actions';
import LayoutDefault from 'components/layout/layout-default';
import useSocialLanding from 'hooks/auth/use-social-landing';
import type { SocialProvider } from 'components/auth/social/social-attempts';

const PROVIDER_NAMES: Record<SocialProvider, string> = { google: 'Google', twitter: 'Twitter' };
const CONTEXT_ACTIONS: Record<SocialContext, string> = { login: 'login with', link: 'connect with' };

type Props = { provider: SocialProvider; context: SocialContext };

const isProvider = (value: unknown): value is SocialProvider => typeof value === 'string' && Object.hasOwn(PROVIDER_NAMES, value);
const isContext = (value: unknown): value is SocialContext => typeof value === 'string' && Object.hasOwn(CONTEXT_ACTIONS, value);

export const getServerSideProps: GetServerSideProps<Props> = async ({ params }) => {
  const provider = params?.provider;
  const context = params?.context;
  if (!isProvider(provider) || !isContext(context)) return { notFound: true };
  return { props: { provider, context } };
};

const SocialLandingPage = ({ provider, context }: Props) => {
  const failed = useSocialLanding(provider, context);

  if (failed) {
    return (
      <LayoutDefault>
        <div>{`An error occurred while trying to ${CONTEXT_ACTIONS[context]} ${PROVIDER_NAMES[provider]}.`}</div>
      </LayoutDefault>
    );
  }
  return null;
};

export default SocialLandingPage;

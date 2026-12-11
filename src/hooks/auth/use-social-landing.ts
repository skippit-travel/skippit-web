import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import type { ParsedUrlQuery } from 'querystring';
import type { AxiosResponse } from 'axios';
import saveLanguage from 'actions/save-language';
import ROUTES from 'utils/vars/routes';
import { useAuthenticated } from 'auth/auth-store';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { googleLogin, twitterLogin, type SocialContext } from 'auth/auth-actions';
import { consumeAttempt, type SocialAttempt, type SocialProvider } from 'components/auth/social/social-attempts';

type Provider = {
  exchange: (data: unknown, context: SocialContext) => Promise<AxiosResponse>;
  read: (query: ParsedUrlQuery) => {
    cancelled: boolean;
    matches: (attempt: SocialAttempt) => boolean;
    payload: (attempt: SocialAttempt) => unknown;
  };
};

const PROVIDERS: Record<SocialProvider, Provider> = {
  google: {
    exchange: googleLogin,
    read: ({ code, state, error }) => ({
      cancelled: Boolean(error),
      matches: attempt => typeof state === 'string' && typeof code === 'string' && attempt.state === state,
      payload: attempt => ({ roles: attempt.roles, authenticationCode: code }),
    }),
  },
  twitter: {
    exchange: twitterLogin,
    read: ({ denied, oauth_token, oauth_verifier }) => ({
      cancelled: Boolean(denied),
      matches: attempt => typeof oauth_token === 'string' && typeof oauth_verifier === 'string' && attempt.token === oauth_token,
      payload: attempt => ({
        roles: attempt.roles,
        token: attempt.token,
        tokenSecret: attempt.tokenSecret,
        oauthToken: oauth_token,
        oauthVerifier: oauth_verifier,
      }),
    }),
  },
};

/**
 * Handles a provider callback page once, in the browser. The provider's answer must match the
 * attempt this tab started (Google `state`, Twitter request token) within ten minutes. Linking
 * waits for the restored login and fails without one; it never falls back to login.
 * Returns true when the callback failed, so the page can show its error.
 */
export default function useSocialLanding(provider: SocialProvider, context: SocialContext) {
  const router = useRouter();
  const { initialized, accessToken } = useAuthenticated();
  const handled = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (handled.current || !router.isReady || (context === 'link' && !initialized)) return;
    handled.current = true;

    const { exchange, read } = PROVIDERS[provider];
    const callback = read(router.query);
    const attempt = consumeAttempt(provider, context, callback.matches);
    const fail = () => {
      setFailed(true);
      if (context === 'link') router.push(attempt?.returnPath ?? ROUTES.HOME, undefined, { locale: attempt?.locale });
    };
    if (callback.cancelled || !attempt || (context === 'link' && !accessToken)) {
      fail();
      return;
    }

    const { locale } = attempt;
    exchange(callback.payload(attempt), context)
      .then(res => {
        if (context === 'link') {
          router.push(ROUTES.SETTINGS_LINKED_ACCOUNTS, undefined, { locale });
          return;
        }
        saveLanguage(locale);
        if (res.status === HttpResponseCode.CREATED) {
          router.push(ROUTES.REGISTER_PHOTO, undefined, { locale });
        } else {
          router.push(attempt.returnPath ?? ROUTES.HOME, undefined, { locale });
        }
      })
      .catch(fail);
  }, [provider, context, router, initialized, accessToken]);

  return failed;
}

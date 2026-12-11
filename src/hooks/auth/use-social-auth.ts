import { useRouter } from 'next/router';
import Role from 'auth/role';
import useI18n from 'i18n/use-i18n';
import saveLanguage from 'actions/save-language';
import api from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { facebookLogin, type SocialContext } from 'auth/auth-actions';
import { getRedirect } from 'utils/helpers/router-helpers';
import { createState, startAttempt } from 'components/auth/social/social-attempts';

type Options = { context?: SocialContext; roles?: string[]; onCreated?: () => void };

export default function useSocialAuth({ context = 'login', roles = [Role.USER], onCreated }: Options) {
  const router = useRouter();
  const { locale } = useI18n();

  function facebookSuccess(token: string) {
    return facebookLogin({ roles, fbAccessToken: token }, context)
      .then(res => {
        saveLanguage(locale);
        if (res.status !== HttpResponseCode.CREATED) {
          router.push(getRedirect(router.query, ROUTES.HOME));
        } else if (onCreated) {
          onCreated();
        } else {
          router.push(ROUTES.REGISTER_PHOTO);
        }
      });
  }

  function twitterRedirect() {
    return api.post<{ token: string; tokenSecret: string; authUrl: string }>(paths.authTwitterUrl, null, { params: { context } })
      .then(res => {
        const { token, tokenSecret, authUrl } = res.data;
        startAttempt('twitter', context, { roles, locale, returnPath: router.query.redirect, token, tokenSecret });
        window.location.href = authUrl;
      });
  }

  function googleRedirect() {
    const state = createState();
    return api.post<string>(paths.authGoogleUrl, null, { params: { context, state } })
      .then(res => {
        startAttempt('google', context, { roles, locale, returnPath: router.query.redirect, state });
        window.location.href = res.data;
      });
  }

  return { facebookSuccess, twitterRedirect, googleRedirect };
}

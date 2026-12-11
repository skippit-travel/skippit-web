import Link from 'next/link';
import { Formik, type FormikErrors } from 'formik';
import { isAxiosError } from 'actions/api';
import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import useLogin from 'hooks/auth/use-login';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import AuthContainer from 'components/auth/auth-container';
import TextField from 'components/general/fields/text-field';
import useSocialAuth from 'hooks/auth/use-social-auth';
import SocialDivider from 'components/auth/social/social-divider';
import SocialButtons from 'components/auth/social/social-buttons';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import { AuthErrors, AuthForm, AuthLink, AuthSubmitButton } from 'components/auth/auth-components';

type LoginValues = { username: string; password: string };

function validate(values: LoginValues) {
  const errors: FormikErrors<LoginValues> = {};
  if (!values.username) errors.username = 'auth.login.email.null';
  if (!values.password) errors.password = 'auth.login.password.null';
  return errors;
}

function LoginPage() {
  const { t } = useI18n();
  const login = useLogin();
  const router = useRouter();
  const [errors, setErrors] = useState<string[] | undefined>(undefined);
  const { facebookSuccess, twitterRedirect, googleRedirect } = useSocialAuth({});

  async function onSubmit(values: LoginValues) {
    try {
      await login(values.username, values.password);
    } catch (err) {
      if (!isAxiosError(err) || !err.response) throw err;
      setErrors([t(`auth.login.${err.response.status}`, { _: t('general.failed') })]);
    }
  }

  async function onFacebookLogin(token: string) {
    try {
      await facebookSuccess(token);
    } catch (err) {
      if (!isAxiosError(err) || !err.response) throw err;
      setErrors([t(`auth.login.${err.response.status}`, { _: t('general.failed') })]);
    }
  }

  return (
    <AuthContainer
      title={t('auth.login.title')}
      subtitle={<>{t('auth.register.prompt')} <AuthLink href={{ pathname: ROUTES.AUTH_REGISTER.user, query: router.query }}>{t('auth.register.link')}</AuthLink></>}
    >
      <Formik initialValues={{ username: '', password: '' }} validate={validate} onSubmit={onSubmit}>
        {({ isSubmitting }) => (
          <AuthForm>
            <TextField type="email" name="username" label={t('auth.login.email')} autoComplete="username" autoFocus />
            <div className="flex flex-col gap-2">
              <TextField type="password" name="password" label={t('auth.login.password')} autoComplete="current-password" />
              <Link href={ROUTES.AUTH_FORGOT} className="self-end text-sm font-medium text-primary no-underline hover:underline">
                {t('auth.login.forgot')}
              </Link>
            </div>
            <AuthErrors errors={errors} />
            <AuthSubmitButton disabled={isSubmitting}>{t('auth.login.login')}</AuthSubmitButton>
          </AuthForm>
        )}
      </Formik>
      <SocialDivider />
      <SocialButtons onFacebook={onFacebookLogin} onTwitter={twitterRedirect} onGoogle={googleRedirect} />
    </AuthContainer>
  );
}

export default withRedirectAuthenticated(LoginPage);

import Link from 'next/link';
import { Formik, type FormikErrors } from 'formik';
import { isAxiosError } from 'actions/api';
import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import useLogin from 'hooks/auth/use-login';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import AuthContainer from 'components/auth/auth-container';
import LayoutDefault from 'components/layout/layout-default';
import useSocialAuth from 'hooks/auth/use-social-auth';
import SocialDivider from 'components/auth/social/social-divider';
import SocialButtons from 'components/auth/social/social-buttons';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import { AuthForm, AuthFormActions, AuthFormActionsLinks, AuthFormPassword, AuthFormTextField } from 'components/auth/auth-components';
import styles from 'pages/auth/login-page.module.scss';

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
      setErrors([String(err.response.status)]);
    }
  }

  async function onFacebookLogin(token: string) {
    try {
      await facebookSuccess(token);
    } catch (err) {
      if (!isAxiosError(err) || !err.response) throw err;
      setErrors([String(err.response.status)]);
    }
  }

  return (
    <LayoutDefault>
      <AuthContainer title={t('auth.login.title')}>
        <Formik initialValues={{ username: '', password: '' }} validate={validate} onSubmit={onSubmit}>
          {() => (
            <AuthForm>
              <AuthFormTextField
                type="email"
                name="username"
                label={t('auth.login.email')}
                placeholder={t('auth.login.email')}
                variant="outlined"
                autoComplete="username"
                autoFocus
              />
              <AuthFormPassword
                type="password"
                name="password"
                label={t('auth.login.password')}
                placeholder={t('auth.login.password')}
                variant="outlined"
                autoComplete="current-password"
              />
              <AuthFormActions>
                {errors?.length && (
                  <div className={styles.errors}>
                    {errors.map(error => (
                      <Alert key={error} severity="error">
                        {t(`auth.login.${error}`)}
                      </Alert>
                    ))}
                  </div>
                )}
                <Button type="submit" variant="contained" color="primary" fullWidth>
                  {t('auth.login.login')}
                </Button>
                <AuthFormActionsLinks>
                  <Link href={{ pathname: ROUTES.AUTH_REGISTER.user, query: router.query }}>Sign up</Link>
                  <Link href={ROUTES.AUTH_FORGOT}>Forgot password?</Link>
                </AuthFormActionsLinks>
              </AuthFormActions>
            </AuthForm>
          )}
        </Formik>
        <SocialDivider />
        <SocialButtons onFacebook={onFacebookLogin} onTwitter={twitterRedirect} onGoogle={googleRedirect} />
      </AuthContainer>
    </LayoutDefault>
  );
}

export default withRedirectAuthenticated(LoginPage);

import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { accessToken, withAuthRedirect } from 'auth';
import { Formik } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/router';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import Button from 'components/general/button';
import { TextField, PasswordField } from 'components/general/fields';
import LayoutDefault from 'components/layout/LayoutDefault';
import Alert from 'components/general/alert/Alert';
import Typography from 'components/general/typography/Typography';
import useSocialAuth from 'components/auth/social/useSocialAuth';
import SocialDivider from 'components/auth/social/SocialDivider';
import SocialButtons from 'components/auth/social/SocialButtons';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';

const LoginPageSC = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const LoginPaneSC = styled.div`
  width: 100%;
  ${(props) => props.theme.breakpoints.tablet`
    width: 500px;
  `}
`;
const FieldSC = styled.div`
  width: 100%;
  height: 85px;
`;
const ErrorSC = styled.div`
  margin-bottom: 1em;
`;

function doRedirect(router) {
  const { redirect, ...query } = router.query;
  router.push({ pathname: redirect ?? ROUTES.HOME, query });
}

function validate(values) {
  const errors = {};
  if (!values.username) errors.username = 'Please type your email!';
  if (!values.password) errors.password = 'Please choose a password!';
  return errors;
}

function Login() {
  const { t } = useI18n();
  const router = useRouter();
  const [errors, setErrors] = useState(undefined);
  const { facebookSuccess, twitterRedirect, googleRedirect } = useSocialAuth({});

  async function onSubmit(values) {
    try {
      await accessToken(values.username, values.password);
      doRedirect(router);
    } catch (err) {
      setErrors([err.response.status]);
    }
  }

  async function onFacebookLogin(token) {
    try {
      const res = await facebookSuccess(token);
      if (res.status === HttpResponseCode.CREATED) {
        router.push(ROUTES.REGISTER_PHOTO);
      } else {
        doRedirect(router);
      }
    } catch (err) {
      setErrors(err.response.status);
    }
  }

  return (
    <LayoutDefault>
      <LoginPageSC>
        <LoginPaneSC>
          <Typography color="inherit" align="center" variant="h3" marked="center">
            {t('auth.login.title')}
          </Typography>
          <Formik
            initialValues={{ username: '', password: '' }}
            validate={validate}
            onSubmit={onSubmit}
          >
            {
              () => (
                <AuthForm>
                  <FieldSC
                    type="email"
                    name="username"
                    label={t('auth.login.email')}
                    placeholder={t('auth.login.email')}
                    variant="outlined"
                    autoComplete="username"
                    as={TextField}
                  />
                  <FieldSC
                    type="password"
                    name="password"
                    label={t('auth.login.password')}
                    placeholder={t('auth.login.password')}
                    variant="outlined"
                    autoComplete="current-password"
                    as={PasswordField}
                  />
                  <AuthFormActions>
                    {
                      errors?.length && (
                        <ErrorSC>
                          {
                            errors.map(error => (
                              <Alert key={error} severity="error">{t(`auth.login.${error}`)}</Alert>
                            ))
                          }
                        </ErrorSC>
                      )
                    }
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      fullWidth
                    >
                      {t('auth.login.login')}
                    </Button>
                    <Link href="/auth/forgot">Forgot password?</Link>
                  </AuthFormActions>
                </AuthForm>
              )
            }
          </Formik>
          {/*<SocialDivider />*/}
          {/*<SocialButtons*/}
          {/*  onFacebook={onFacebookLogin}*/}
          {/*  onTwitter={twitterRedirect}*/}
          {/*  onGoogle={googleRedirect}*/}
          {/*/>*/}
        </LoginPaneSC>
      </LoginPageSC>
    </LayoutDefault>
  );
}

export default withAuthRedirect(Login);

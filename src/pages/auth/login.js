import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { accessToken, withAuthRedirect } from 'auth';
import { Formik } from 'formik';
import Link from 'next/link';
import Button from 'components/general/button';
import { TextField, PasswordField } from 'components/general/fields';
import LayoutDefault from 'components/layout/LayoutDefault';
import Alert from 'components/general/alert/Alert';
import Typography from 'components/general/typography/Typography';
import FacebookLogin from 'components/auth/social/facebook/FacebookLogin';
import TwitterLogin from 'components/auth/social/twitter/TwitterLogin';
import GoogleLogin from 'components/auth/social/google/GoogleLogin';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import useSocialAuth from 'components/auth/social/useSocialAuth';
import styled from 'styled-components';

const LoginSC = styled.div`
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

function validate(values) {
  const errors = {};
  if (!values.username) errors.username = 'Please type your email!';
  if (!values.password) errors.password = 'Please choose a password!';
  return errors;
}

function Login() {
  const { t } = useI18n();
  const [response, setResponse] = useState(undefined);
  const [errorMessage, setErrorMessage] = useState('');
  const { facebookSuccess, twitterRedirect, googleRedirect } = useSocialAuth({});

  async function onSubmit(values) {
    try {
      await accessToken(values.username, values.password);
      setResponse('success');
    } catch (err) {
      setResponse('failure');
      setErrorMessage(err.response.data.error_description);
    }
  }

  async function onFacebookLogin(token) {
    try {
      await facebookSuccess(token);
      setResponse('success');
    } catch (err) {
      setResponse('failure');
      setErrorMessage(err.response.data.error_description);
    }
  }

  return (
    <LayoutDefault>
      <LoginSC>
        <Typography color="inherit" align="center" variant="h3" marked="center">
          {t('auth.login.title')}
        </Typography>
        <Formik
          initialValues={{ username: '', password: '' }}
          validate={validate}
          onSubmit={onSubmit}
        >
          {
            ({ handleSubmit }) => (
              <AuthForm onSubmit={handleSubmit}>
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
                  {response === 'failure' && <ErrorSC><Alert severity="error">{errorMessage}</Alert></ErrorSC>}
                  <Button type="submit" variant="contained" color="primary" size="large" fullWidth>{t('auth.login.login')}</Button>
                  <Link href="/auth/forgot">Forgot password?</Link>
                </AuthFormActions>
              </AuthForm>
            )
          }
        </Formik>
        <FacebookLogin scope="email" onSuccess={onFacebookLogin} />
        <TwitterLogin onClick={twitterRedirect} />
        <GoogleLogin onClick={googleRedirect} />
      </LoginSC>
    </LayoutDefault>
  );
}

export default withAuthRedirect(Login);

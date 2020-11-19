import React, { useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { accessToken, withAuthRedirect } from 'auth';
import { Formik } from 'formik';
import Link from 'next/link';
import Button from 'components/general/button';
import { TextField, PasswordField } from 'components/general/fields';
import LayoutDefault from 'components/layout/LayoutDefault';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';
import Typography from 'components/general/typography/Typography';

const LoginSC = styled.div`
  width: 100%;
  ${(props) => props.theme.breakpoints.tablet`
    width: 500px;
  `}
`;

function validate(values) {
  const errors = {};
  if (!values.username) errors.username = 'Please type your email!';
  if (!values.password) errors.password = 'Please choose a password!';
  return errors;
}

function Login() {
  const { t } = useI18n();

  const onSubmit = useCallback((values) => {
    accessToken(values.username, values.password);
  }, []);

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
                <TextField
                  type="email"
                  name="username"
                  label={t('auth.login.email')}
                  placeholder={t('auth.login.email')}
                  variant="outlined"
                  autoComplete="username"
                />
                <PasswordField
                  type="password"
                  name="password"
                  label={t('auth.login.password')}
                  placeholder={t('auth.login.password')}
                  variant="outlined"
                  autoComplete="current-password"
                />
                <AuthFormActions>
                  <Button type="submit" variant="contained" color="primary" size="large" fullWidth>{t('auth.login.login')}</Button>
                  <Link href="/auth/forgot" className="test">Forgotten your password?</Link>
                </AuthFormActions>
              </AuthForm>
            )
          }
        </Formik>
      </LoginSC>
    </LayoutDefault>
  );
}

export default withAuthRedirect(Login);

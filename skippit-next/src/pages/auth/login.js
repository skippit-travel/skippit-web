import React, { useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { accessToken, useRedirectAuthenticated } from 'auth';
import { Field, Formik } from 'formik';
import { Button } from 'components/general/button';
import { InputField } from 'components/general/fields';
import LayoutDefault from 'components/layout/LayoutDefault';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';
import Typography from 'components/general/typography/Typography';
import { withStyles } from '@material-ui/core/styles';

const LoginSC = styled.div`
  width: 100%;
  max-width: 500px;
`;

function validate(values) {
  const errors = {};
  if (!values.username) errors.username = 'Please type your email!';
  if (!values.password) errors.password = 'Please choose a password!';
  return errors;
}

export default function Login() {
  useRedirectAuthenticated();
  const { t } = useI18n();

  const onSubmit = useCallback((values) => {
    accessToken(values.username, values.password);
  }, []);

  console.log(withStyles());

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
                <Field
                  type="email"
                  name="username"
                  label={t('auth.login.email')}
                  placeholder={t('auth.login.email')}
                  component={InputField}
                />
                <Field
                  type="password"
                  name="password"
                  label={t('auth.login.password')}
                  placeholder={t('auth.login.password')}
                  component={InputField}
                />
                <AuthFormActions>
                  <Button type="submit" variant="contained">{t('auth.login.login')}</Button>
                </AuthFormActions>
              </AuthForm>
            )
          }
        </Formik>
      </LoginSC>
    </LayoutDefault>
  );
}

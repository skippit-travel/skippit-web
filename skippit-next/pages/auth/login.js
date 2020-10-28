import React, { useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { accessToken } from 'auth';
import { Field, Formik } from 'formik';
import { Button } from 'components/general/button';
import { InputField } from 'components/general/fields';
import LayoutDefault from 'components/layout/LayoutDefault';
import { AuthForm, AuthFormTitle, AuthFormActions } from 'components/auth/auth-components';
import useRedirectAuthenticated from 'components/auth/useRedirectAuthenticated';
import styled from 'styled-components';

const LoginSC = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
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

  return (
    <LayoutDefault>
      <LoginSC>
        <Formik
          initialValues={{ username: '', password: '' }}
          validate={validate}
          onSubmit={onSubmit}
        >
          {
            ({ handleSubmit }) => (
              <AuthForm onSubmit={handleSubmit}>
                <AuthFormTitle>{t('auth.login.title')}</AuthFormTitle>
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
                  <Button type="submit">{t('auth.login.login')}</Button>
                </AuthFormActions>
              </AuthForm>
            )
          }
        </Formik>
      </LoginSC>
    </LayoutDefault>
  );
}

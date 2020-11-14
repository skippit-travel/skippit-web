import React, { useState, useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import useI18n from 'i18n/useI18n';
import { Formik } from 'formik';
import Button from 'components/general/button';
import { TextField, PasswordField } from 'components/general/fields';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import LayoutDefault from 'components/layout/LayoutDefault';
import styled from 'styled-components';
import Typography from 'components/general/typography/Typography';

const RegisterPageSC = styled.div`
  width: 100%;
  ${(props) => props.theme.breakpoints.tablet`
    width: 500px;
  `}
`;

const InitialValues = {
  email: '',
  firstName: '',
  lastName: '',
  password: '',
  passwordRepeat: '',
  acceptTerms: true,
};

const validate = (values) => {
  const errors = {};
  if (!values.email) errors.email = 'Please type your email!';
  if (!values.firstName) errors.firstName = 'Please type your first name!';
  if (!values.lastName) errors.lastName = 'Please type your last name!';
  else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) errors.email = 'Invalid email address!';
  if (!values.password) errors.password = 'Please choose a password!';
  if (!values.passwordRepeat) errors.passwordRepeat = 'Please enter your password again!';
  return errors;
};

const RegisterPage = () => {
  const { t } = useI18n();
  const [response, setResponse] = useState(undefined);
  const onSubmit = useCallback((values, { setSubmitting }) => {
    values.role = 'role.business';
    ajaxService.post(Backend.REGISTER, values)
      .then(() => {
        setResponse('success');
        setSubmitting(false);
      })
      .catch(() => {
        setResponse('failure');
        setSubmitting(false);
      });
  }, []);

  if (response === 'success') {
    return (
      <div className="register-form">
        <span className="success">A confirmation email has been sent to you!</span>
      </div>
    );
  }
  if (response === 'failure') {
    return (
      <div className="register-form">
        <span className="failure">An error occurred on registration.</span>
      </div>
    );
  }
  return (
    <LayoutDefault>
      <RegisterPageSC>
        <Typography color="inherit" align="center" variant="h3" marked="center">{t('auth.register.business.title')}</Typography>
        <Formik
          initialValues={InitialValues}
          validate={validate}
          onSubmit={onSubmit}
        >
          {
            ({ handleSubmit }) => (
              <AuthForm onSubmit={handleSubmit}>
                <TextField
                  type="email"
                  name="email"
                  label={t('auth.register.email')}
                  placeholder={t('auth.register.email')}
                  variant="outlined"
                />
                <TextField
                  name="firstName"
                  label={t('auth.register.firstName')}
                  placeholder={t('auth.register.firstName')}
                  variant="outlined"
                />
                <TextField
                  name="lastName"
                  label={t('auth.register.lastName')}
                  placeholder={t('auth.register.lastName')}
                  variant="outlined"
                  autoComplete="username"
                />
                <PasswordField
                  name="password"
                  label={t('auth.register.password')}
                  placeholder={t('auth.register.password')}
                  component={PasswordField}
                  variant="outlined"
                  autoComplete="new-password"
                />
                <PasswordField
                  name="passwordRepeat"
                  label={t('auth.register.passwordRepeat')}
                  placeholder={t('auth.register.passwordRepeat')}
                  variant="outlined"
                  autoComplete="new-password"
                />
                <AuthFormActions>
                  <Button type="submit" variant="contained" color="primary" size="large" fullWidth>{t('auth.register.register')}</Button>
                </AuthFormActions>
              </AuthForm>
            )
          }
        </Formik>
      </RegisterPageSC>
    </LayoutDefault>
  );
};

export default RegisterPage;

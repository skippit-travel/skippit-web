import PropTypes from 'prop-types';
import { Formik } from 'formik';
import Button from 'components/general/button';
import Alert from 'components/general/alert/Alert';
import Typography from 'components/general/typography/Typography';
import { PasswordField, TextField } from 'components/general/fields';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';

const RegisterPageSC = styled.div`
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
  else if (values.password.length < 8) errors.password = 'Password should be at least 8 characters';
  if (!values.passwordRepeat) errors.passwordRepeat = 'Please enter your password again!';
  return errors;
};

const RegisterForm = ({ title, error, onSubmit, t }) => (
  <RegisterPageSC>
    <Typography color="inherit" align="center" variant="h3" marked="center">{t(title)}</Typography>
    <Formik
      initialValues={InitialValues}
      validate={validate}
      onSubmit={onSubmit}
    >
      {
        ({ handleSubmit }) => (
          <AuthForm onSubmit={handleSubmit}>
            <FieldSC
              type="email"
              name="email"
              label={t('auth.register.email')}
              placeholder={t('auth.register.email')}
              variant="outlined"
              as={TextField}
            />
            <FieldSC
              name="firstName"
              label={t('auth.register.firstName')}
              placeholder={t('auth.register.firstName')}
              variant="outlined"
              as={TextField}
            />
            <FieldSC
              name="lastName"
              label={t('auth.register.lastName')}
              placeholder={t('auth.register.lastName')}
              variant="outlined"
              autoComplete="username"
              as={TextField}
            />
            <FieldSC
              name="password"
              label={t('auth.register.password')}
              placeholder={t('auth.register.password')}
              variant="outlined"
              autoComplete="new-password"
              as={PasswordField}
            />
            <FieldSC
              name="passwordRepeat"
              label={t('auth.register.passwordRepeat')}
              placeholder={t('auth.register.passwordRepeat')}
              variant="outlined"
              autoComplete="new-password"
              as={PasswordField}
            />
            {
              error && (
                <ErrorSC>
                  <Alert severity="error">{error}</Alert>
                </ErrorSC>
              )
            }
            <AuthFormActions>
              <Button type="submit" variant="contained" color="primary" size="large" fullWidth>{t('auth.register.register')}</Button>
            </AuthFormActions>
          </AuthForm>
        )
      }
    </Formik>
  </RegisterPageSC>
);

RegisterForm.propTypes = {
  title: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default RegisterForm;

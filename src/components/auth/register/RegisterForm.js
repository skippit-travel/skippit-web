import PropTypes from 'prop-types';
import { Formik } from 'formik';
import Typography from 'components/general/typography/Typography';
import Button from 'components/general/button';
import { PasswordField, TextField } from 'components/general/fields';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';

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

const RegisterForm = ({ title, onSubmit, t }) => (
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
);

RegisterForm.propTypes = {
  title: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default RegisterForm;

import PropTypes from 'prop-types';
import { Formik } from 'formik';
import useI18n from 'i18n/useI18n';
import Link from 'components/general/link/Link'
import Button from 'components/general/button';
import Alert from 'components/general/alert/Alert';
import Typography from 'components/general/typography/Typography';
import { TextField, PasswordField, CheckboxField } from 'components/general/fields';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';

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
  acceptTerms: false,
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
  if (values.password && values.passwordRepeat && values.password !== values.passwordRepeat) {
    errors.passwordRepeat = 'Passwords do not match';
  }
  if (!values.acceptTerms) errors.acceptTerms = 'Please accept terms and conditions';
  return errors;
};

const RegisterForm = ({ title, errors, onSubmit }) => {
  const { t } = useI18n();
  return (
    <div>
      <Typography color="inherit" align="center" variant="h3" marked="center">{t(title)}</Typography>
      <Formik
        initialValues={InitialValues}
        validate={validate}
        onSubmit={onSubmit}
      >
        {
          ({ isSubmitting }) => (
            <AuthForm>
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
              <FieldSC
                name="acceptTerms"
                label={<span>{t('auth.register.accept')} <Link href="/legal/terms" target="_blank">{t('auth.register.terms')}</Link></span>}
                variant="outlined"
                as={CheckboxField}
              />
              {
                errors?.length && (
                  <ErrorSC>
                    {
                      errors.map(error => (
                        <Alert key={error} severity="error">{t(error)}</Alert>
                      ))
                    }
                  </ErrorSC>
                )
              }
              <AuthFormActions>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  disabled={isSubmitting}
                >
                  {t('auth.register.register')}
                </Button>
              </AuthFormActions>
            </AuthForm>
          )
        }
      </Formik>
    </div>
  );
}

RegisterForm.propTypes = {
  title: PropTypes.string.isRequired,
  errors: PropTypes.arrayOf(PropTypes.string),
  onSubmit: PropTypes.func.isRequired,
};

export default RegisterForm;

import useI18n from 'i18n/useI18n';
import { Formik, FormikValues } from 'formik';
import Button from 'components/general/button';
import Link from 'components/general/link/Link'
import { AuthForm, AuthFormActions, AuthFormCheckbox, AuthFormErrors, AuthFormPassword, AuthFormTextField } from 'components/auth/auth-components';

const InitialValues = {
  email: '',
  firstName: '',
  lastName: '',
  password: '',
  passwordRepeat: '',
  acceptTerms: false,
};

const validate = (values: any) => {
  const errors: any = {};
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

type Props = {
  errors?: string[];
  onSubmit: (values: FormikValues) => void;
};

const RegisterForm = ({ errors, onSubmit }: Props) => {
  const { t } = useI18n();
  return (
    <Formik
      initialValues={InitialValues}
      validate={validate}
      onSubmit={onSubmit}
    >
      {
        ({ isSubmitting }) => (
          <AuthForm>
            <AuthFormTextField
              type="email"
              name="email"
              label={t('auth.register.email')}
              placeholder={t('auth.register.email')}
              variant="outlined"
            />
            <AuthFormTextField
              name="firstName"
              label={t('auth.register.firstName')}
              placeholder={t('auth.register.firstName')}
              variant="outlined"
            />
            <AuthFormTextField
              name="lastName"
              label={t('auth.register.lastName')}
              placeholder={t('auth.register.lastName')}
              variant="outlined"
              autoComplete="username"
            />
            <AuthFormPassword
              name="password"
              label={t('auth.register.password')}
              placeholder={t('auth.register.password')}
              variant="outlined"
              autoComplete="new-password"
            />
            <AuthFormPassword
              name="passwordRepeat"
              label={t('auth.register.passwordRepeat')}
              placeholder={t('auth.register.passwordRepeat')}
              variant="outlined"
              autoComplete="new-password"
            />
            <AuthFormCheckbox
              name="acceptTerms"
              label={<span>{t('auth.register.accept')} <Link href="/legal/terms" target="_blank">{t('auth.register.terms')}</Link></span>}
            />
            <AuthFormErrors errors={errors} />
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
  );
};

export default RegisterForm;

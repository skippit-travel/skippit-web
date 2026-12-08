import useI18n from 'i18n/use-i18n';
import { Formik, type FormikErrors, type FormikHelpers } from 'formik';
import Button from '@mui/material/Button';
import Link from 'next/link';
import {
  AuthForm,
  AuthFormActions,
  AuthFormCheckbox,
  AuthFormErrors,
  AuthFormPassword,
  AuthFormTextField,
} from 'components/auth/auth-components';

const InitialValues = {
  email: '',
  firstName: '',
  lastName: '',
  password: '',
  passwordRepeat: '',
  acceptTerms: false,
};

export type RegisterValues = typeof InitialValues;

const validate = (values: RegisterValues) => {
  const errors: FormikErrors<RegisterValues> = {};
  if (!values.email) errors.email = 'RegisterForm.email.required';
  else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) errors.email = 'RegisterForm.email.invalid';
  if (!values.firstName) errors.firstName = 'RegisterForm.firstName.required';
  if (!values.lastName) errors.lastName = 'RegisterForm.lastName.required';
  if (!values.password) errors.password = 'RegisterForm.password.required';
  else if (values.password.length < 8) errors.password = 'RegisterForm.password.length';
  if (!values.passwordRepeat) errors.passwordRepeat = 'RegisterForm.passwordRepeat.required';
  if (values.password && values.passwordRepeat && values.password !== values.passwordRepeat) {
    errors.passwordRepeat = 'RegisterForm.passwordRepeat.no.match';
  }
  if (!values.acceptTerms) errors.acceptTerms = 'RegisterForm.terms.required';
  return errors;
};

type Props = {
  errors?: string[];
  onSubmit: (values: RegisterValues, helpers: FormikHelpers<RegisterValues>) => void;
};

const RegisterForm = ({ errors, onSubmit }: Props) => {
  const { t } = useI18n();
  return (
    <Formik initialValues={InitialValues} validate={validate} onSubmit={onSubmit}>
      {({ isSubmitting }) => (
        <AuthForm>
          <AuthFormTextField
            type="email"
            name="email"
            label={t('RegisterForm.email')}
            placeholder={t('RegisterForm.email')}
            variant="outlined"
          />
          <AuthFormTextField
            name="firstName"
            label={t('RegisterForm.firstName')}
            placeholder={t('RegisterForm.firstName')}
            variant="outlined"
          />
          <AuthFormTextField
            name="lastName"
            label={t('RegisterForm.lastName')}
            placeholder={t('RegisterForm.lastName')}
            variant="outlined"
            autoComplete="username"
          />
          <AuthFormPassword
            name="password"
            label={t('RegisterForm.password')}
            placeholder={t('RegisterForm.password')}
            variant="outlined"
            autoComplete="new-password"
          />
          <AuthFormPassword
            name="passwordRepeat"
            label={t('RegisterForm.passwordRepeat')}
            placeholder={t('RegisterForm.passwordRepeat')}
            variant="outlined"
            autoComplete="new-password"
          />
          <AuthFormCheckbox
            name="acceptTerms"
            label={
              <span>
                {t('RegisterForm.accept')}{' '}
                <Link href="/legal/terms" target="_blank">
                  {t('RegisterForm.terms')}
                </Link>
              </span>
            }
          />
          <AuthFormErrors errors={errors} />
          <AuthFormActions>
            <Button type="submit" variant="contained" color="primary" fullWidth disabled={isSubmitting}>
              {t('RegisterForm.register')}
            </Button>
          </AuthFormActions>
        </AuthForm>
      )}
    </Formik>
  );
};

export default RegisterForm;

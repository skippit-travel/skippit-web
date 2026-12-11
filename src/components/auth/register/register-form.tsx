import useI18n from 'i18n/use-i18n';
import { Formik, type FormikErrors, type FormikHelpers } from 'formik';
import Link from 'next/link';
import ROUTES from 'utils/vars/routes';
import { isEmail } from 'utils/helpers/email-helpers';
import TextField from 'components/general/fields/text-field';
import CheckboxField from 'components/general/fields/checkbox-field';
import { AuthErrors, AuthForm, AuthSubmitButton } from 'components/auth/auth-components';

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
  else if (!isEmail(values.email)) errors.email = 'RegisterForm.email.invalid';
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
          <TextField type="email" name="email" label={t('RegisterForm.email')} autoComplete="email" />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField name="firstName" label={t('RegisterForm.firstName')} autoComplete="given-name" />
            <TextField name="lastName" label={t('RegisterForm.lastName')} autoComplete="family-name" />
          </div>
          <TextField type="password" name="password" label={t('RegisterForm.password')} autoComplete="new-password" />
          <TextField type="password" name="passwordRepeat" label={t('RegisterForm.passwordRepeat')} autoComplete="new-password" />
          <CheckboxField
            name="acceptTerms"
            label={
              <>
                {t('RegisterForm.accept')}{' '}
                <Link href={ROUTES.LEGAL_TERMS} target="_blank" className="font-medium text-primary underline">
                  {t('RegisterForm.terms')}
                </Link>
              </>
            }
          />
          <AuthErrors errors={errors} />
          <AuthSubmitButton disabled={isSubmitting}>{t('RegisterForm.register')}</AuthSubmitButton>
        </AuthForm>
      )}
    </Formik>
  );
};

export default RegisterForm;

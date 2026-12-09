import { Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import { useRouter } from 'next/router';
import { useState } from 'react';
import api from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import AuthContainer from 'components/auth/auth-container';
import TextField from 'components/general/fields/text-field';
import Alert from 'components/general/alert';
import { AuthForm, AuthLink, AuthSubmitButton } from 'components/auth/auth-components';

function ForgotPasswordChangePage() {
  const { t } = useI18n();
  const router = useRouter();
  const [changed, setChanged] = useState(false);

  const onSubmit = (values: ChangeValues) => {
    const { token } = router.query;
    return api.put(paths.authForgot, { token, ...values })
      .then(() => setChanged(true));
  };

  return (
    <AuthContainer title={t('auth.forgot.change.title')}>
      {changed
        ? (
          <>
            <Alert tone="success">{t('auth.forgot.change.success')}</Alert>
            <p className="m-0 mt-6 text-[15px]">
              <AuthLink href={ROUTES.AUTH_LOGIN}>{t('auth.login.login')}</AuthLink>
            </p>
          </>
        )
        : (
          <Formik initialValues={{ passwordNew: '', passwordRepeat: '' }} validate={validate} onSubmit={onSubmit}>
            {({ isSubmitting }) => (
              <AuthForm>
                <TextField type="password" name="passwordNew" label={t('auth.forgot.change.password.new')} autoComplete="new-password" autoFocus />
                <TextField type="password" name="passwordRepeat" label={t('auth.forgot.change.password.repeat')} autoComplete="new-password" />
                <AuthSubmitButton disabled={isSubmitting}>{t('auth.forgot.change.submit')}</AuthSubmitButton>
              </AuthForm>
            )}
          </Formik>
        )}
    </AuthContainer>
  );
}

type ChangeValues = { passwordNew: string; passwordRepeat: string };

function validate(values: ChangeValues) {
  const errors: FormikErrors<ChangeValues> = {};
  if (!values.passwordNew) errors.passwordNew = 'RegisterForm.password.required';
  else if (values.passwordNew.length < 8) errors.passwordNew = 'RegisterForm.password.length';
  if (!values.passwordRepeat) errors.passwordRepeat = 'RegisterForm.passwordRepeat.required';
  if (values.passwordNew && values.passwordRepeat && values.passwordNew !== values.passwordRepeat) {
    errors.passwordRepeat = 'RegisterForm.passwordRepeat.no.match';
  }
  return errors;
}

export default withRedirectAuthenticated(ForgotPasswordChangePage);

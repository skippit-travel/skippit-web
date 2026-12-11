import { Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import { useState } from 'react';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import withRedirectAuthenticated from 'auth/with-redirect-authenticated';
import AuthContainer from 'components/auth/auth-container';
import TextField from 'components/general/fields/text-field';
import Alert from 'components/general/alert';
import { AuthForm, AuthLink, AuthSubmitButton } from 'components/auth/auth-components';
import { useNotification } from 'components/general/notification';

function ForgotPasswordPage() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);
  const { notifyError } = useNotification();

  const onSubmit = (values: ForgotValues) =>
    api.post(paths.authForgot, values.username, { headers: { 'Content-Type': 'text/plain' } })
      .then(
        () => setSent(true),
        err => notifyError(isAxiosError(err) && err.response?.status === HttpResponseCode.TOO_MANY_REQUESTS ? 'auth.forgot.429' : 'auth.forgot.failed')
      );

  return (
    <AuthContainer title={t('auth.forgot.title')} subtitle={sent ? undefined : t('auth.forgot.subtitle')}>
      {sent
        ? <Alert tone="success">{t('auth.forgot.success')}</Alert>
        : (
          <Formik initialValues={{ username: '' }} validate={validate} onSubmit={onSubmit}>
            {({ isSubmitting }) => (
              <AuthForm>
                <TextField type="email" name="username" label={t('auth.forgot.email')} autoComplete="username" autoFocus />
                <AuthSubmitButton disabled={isSubmitting}>{t('auth.forgot.submit')}</AuthSubmitButton>
              </AuthForm>
            )}
          </Formik>
        )}
      <p className="m-0 mt-6 text-[15px] text-muted">
        <AuthLink href={ROUTES.AUTH_LOGIN}>{t('auth.forgot.back')}</AuthLink>
      </p>
    </AuthContainer>
  );
}

type ForgotValues = { username: string };

function validate(values: ForgotValues) {
  const errors: FormikErrors<ForgotValues> = {};
  if (!values.username) errors.username = 'auth.login.email.null';
  return errors;
}

export default withRedirectAuthenticated(ForgotPasswordPage);

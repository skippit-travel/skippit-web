import { useState } from 'react';
import type { FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import { isEmail } from 'utils/helpers/email-helpers';
import Alert from 'components/general/alert';
import LaunchNewsletterLayout from 'components/public/newsletter/launch-newsletter-layout';
import LaunchNewsletterFormClient, { type LaunchNewsletterValues } from 'components/public/newsletter/launch-newsletter-form-client';

const LaunchNewsletterClientPage = () => {
  const { t, locale } = useI18n();
  const [error, setError] = useState<number>();
  const [success, setSuccess] = useState(false);

  const onSubmit = async (values: LaunchNewsletterValues) => {
    try {
      await api.post(paths.newsletter, { ...values, locale });
      setSuccess(true);
    } catch (err) {
      if (!isAxiosError(err) || !err.response) throw err;
      setError(err.response.status);
    }
  };

  return (
    <LaunchNewsletterLayout>
      {success ? (
        <Alert tone="success">{t('newsletter.launch.client.form.success')}</Alert>
      ) : (
        <LaunchNewsletterFormClient onSubmit={onSubmit} validate={validate}>
          {error && <Alert tone="error">{t(`newsletter.launch.client.form.${error}`, { _: t('general.failed') })}</Alert>}
        </LaunchNewsletterFormClient>
      )}
    </LaunchNewsletterLayout>
  );
};

const validate = (values: LaunchNewsletterValues) => {
  const errors: FormikErrors<LaunchNewsletterValues> = {};
  if (!values.email) errors.email = 'newsletter.launch.email.required';
  else if (!isEmail(values.email)) errors.email = 'RegisterForm.email.invalid';
  return errors;
};

export default LaunchNewsletterClientPage;

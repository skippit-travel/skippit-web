import { useState } from 'react';
import type { FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import Alert from 'components/general/alert';
import LaunchNewsletterLayout from 'components/public/newsletter/launch-newsletter-layout';
import LaunchNewsletterFormBusiness, { type LaunchNewsletterValues } from 'components/public/newsletter/launch-newsletter-form-business';

const LaunchNewsletterBusinessPage = () => {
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
        <Alert tone="success">{t('newsletter.launch.business.form.success')}</Alert>
      ) : (
        <LaunchNewsletterFormBusiness onSubmit={onSubmit} validate={validate}>
          {error && <Alert tone="error">{t(`newsletter.launch.business.form.${error}`)}</Alert>}
        </LaunchNewsletterFormBusiness>
      )}
    </LaunchNewsletterLayout>
  );
};

const validate = (values: LaunchNewsletterValues) => {
  const errors: FormikErrors<LaunchNewsletterValues> = {};
  if (!values.crewTypes.length) errors.crewTypes = 'newsletter.launch.types.required';
  if (!values.email) errors.email = 'newsletter.launch.email.required';
  return errors;
};

export default LaunchNewsletterBusinessPage;

import Head from 'next/head';
import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import type { FormikErrors } from 'formik';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import Alert from '@mui/material/Alert';
import LaunchNewsletterFormClient, { type LaunchNewsletterValues } from 'components/public/newsletter/launch-newsletter-form-client';
import LaunchNewsletterDescription from 'components/public/newsletter/launch-newsletter-description';
import styles from 'pages/newsletter/launch/launch-newsletter-client-page.module.scss';

const LaunchNewsletterClientPage = () => {
  const { t } = useI18n();
  const [error, setError] = useState<number>();
  const [success, setSuccess] = useState(false);

  const onSubmit = async (values: LaunchNewsletterValues) => {
    try {
      await api.post(paths.newsletter, values);
      setSuccess(true);
    } catch (err) {
      if (!isAxiosError(err) || !err.response) throw err;
      setError(err.response.status);
    }
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Skippit</title>
      </Head>
      <LaunchNewsletterDescription className={styles.description} />
      {success ? (
        <Alert key="success" severity="success" className={styles.successMessage}>
          {t("newsletter.launch.client.form.success")}
        </Alert>
      ) : (
        <LaunchNewsletterFormClient onSubmit={onSubmit} validate={validate} className={styles.form}>
          <div className={styles.errors}>
            {error && (
              <Alert key={error} severity="error">
                {t(`newsletter.launch.client.form.${error}`)}
              </Alert>
            )}
          </div>
        </LaunchNewsletterFormClient>
      )}
    </div>
  );
};

const validate = (values: LaunchNewsletterValues) => {
  const errors: FormikErrors<LaunchNewsletterValues> = {};

  if (!values.email) {
    errors.email = "Please type your email!";
  }

  return errors;
};

export default LaunchNewsletterClientPage;

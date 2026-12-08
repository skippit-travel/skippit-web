import Head from 'next/head';
import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Alert from '@mui/material/Alert';
import LaunchNewsletterFormClient from 'components/public/newsletter/LaunchNewsletterFormClient';
import LaunchNewsletterDescription from 'components/public/newsletter/LaunchNewsletterDescription';
import styles from 'pages/newsletter/launch/LaunchNewsletterClientPage.module.scss';

const LaunchNewsletterClientPage = () => {
  const { t } = useI18n();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (values: any) => {
    try {
      await api.post(paths.newsletter, values);
      setSuccess(true);
    } catch (err: any) {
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

const validate = (values: any) => {
  const errors: any = {};

  if (!values.email) {
    errors.email = "Please type your email!";
  }

  return errors;
};

export default LaunchNewsletterClientPage;

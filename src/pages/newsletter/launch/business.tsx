import { useState } from 'react';
import Head from 'next/head';
import useI18n from 'i18n/use-i18n';
import type { FormikErrors } from 'formik';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import Alert from '@mui/material/Alert';
import LaunchNewsletterDescription from 'components/public/newsletter/launch-newsletter-description';
import LaunchNewsletterFormBusiness, { type LaunchNewsletterValues } from 'components/public/newsletter/launch-newsletter-form-business';
import styles from 'pages/newsletter/launch/launch-newsletter-business-page.module.scss';

const LaunchNewsletterBusinessPage = () => {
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
          {t("newsletter.launch.business.success")}
        </Alert>
      ) : (
        <LaunchNewsletterFormBusiness onSubmit={onSubmit} validate={validate} className={styles.form}>
          <div className={styles.errors}>
            {error && (
              <Alert key={error} severity="error">
                {t(`newsletter.launch.business.${error}`)}
              </Alert>
            )}
          </div>
        </LaunchNewsletterFormBusiness>
      )}
    </div>
  );
};

const validate = (values: LaunchNewsletterValues) => {
  const errors: FormikErrors<LaunchNewsletterValues> = {};

  if (!values.accountTypes.length) {
    errors.accountTypes = "Please choose at least one account type!";
  }
  if (!values.email) {
    errors.email = "Please type your email!";
  }

  return errors;
};

export default LaunchNewsletterBusinessPage;

import { ReactNode } from 'react';
import useI18n from 'i18n/use-i18n';
import { Formik, Form, type FormikErrors } from 'formik';
import Button from '@mui/material/Button';
import TextField from 'components/general/fields/text-field';
import AccountType from 'utils/vars/commons/account-type';
import Typography from '@mui/material/Typography';
import styles from 'components/public/newsletter/launch-newsletter-form-client.module.scss';

export type LaunchNewsletterValues = { email: string; accountTypes: string[] };

const InitialValues: LaunchNewsletterValues = {
  email: '',
  accountTypes: [AccountType.CLIENT],
};

type Props = {
  validate: (values: LaunchNewsletterValues) => FormikErrors<LaunchNewsletterValues>;
  onSubmit: (values: LaunchNewsletterValues) => Promise<void>;
  className?: string;
  children: ReactNode;
};

const LaunchNewsletterFormClient = ({ validate, onSubmit, className = '', children }: Props) => {
  const { t } = useI18n();
  return (
    <div className={`${styles.container} ${className}`}>
      <Typography align="center" variant="h5" className={styles.description}>
        {t('newsletter.launch.client.form.title')}
      </Typography>
      <Formik
        initialValues={InitialValues}
        onSubmit={onSubmit}
        validate={validate}
      >
        {
          () => (
            <Form>
              <TextField
                type="email"
                name="email"
                label={t('newsletter.launch.client.form.email')}
                variant="outlined"
                className={styles.field}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
              >
                {t('newsletter.launch.client.form.submit')}
              </Button>
            </Form>
          )
        }
      </Formik>
      {children}
    </div>
  );
};

export default LaunchNewsletterFormClient;

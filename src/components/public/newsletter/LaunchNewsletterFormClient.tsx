import { ReactNode } from 'react';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Button from 'components/general/button';
import { FormikErrors } from 'formik/dist/types';
import { TextField } from 'components/general/fields';
import AccountType from 'utils/vars/commons/AccountType';
import Typography from 'components/general/typography/Typography';
import styles from 'components/public/newsletter/LaunchNewsletterFormClient.module.css';

const InitialValues = {
  email: '',
  accountTypes: [AccountType.CLIENT],
};

type Props = {
  validate: (values: any) => void | object | Promise<FormikErrors<any>>
  onSubmit: (values: any) => void;
  className?: string;
  children: ReactNode;
};

const LaunchNewsletterFormClient = ({ validate, onSubmit, className = '', children }: Props) => {
  const { t } = useI18n();
  return (
    <div className={`${styles.container} ${className}`}>
      <Typography color="inherit" align="center" variant="h5" className={styles.description}>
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
                // placeholder={t(newsletter.launch.client.form.email)}
                variant="outlined"
                className={styles.field}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                // disabled={isSubmitting}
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

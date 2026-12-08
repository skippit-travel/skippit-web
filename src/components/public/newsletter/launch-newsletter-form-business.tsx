import { ReactNode } from 'react';
import useI18n from 'i18n/use-i18n';
import { Formik, Form, type FormikErrors } from 'formik';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import { AccountTypeBusinessOptions } from 'utils/vars/commons/account-type';
import styles from 'components/public/newsletter/launch-newsletter-form-business.module.scss'

export type LaunchNewsletterValues = { email: string; accountTypes: string[] };

const InitialValues: LaunchNewsletterValues = {
  email: '',
  accountTypes: [],
};

type Props = {
  validate: (values: LaunchNewsletterValues) => FormikErrors<LaunchNewsletterValues>;
  onSubmit: (values: LaunchNewsletterValues) => Promise<void>;
  className?: string;
  children: ReactNode;
};

const LaunchNewsletterFormBusiness = ({ validate, onSubmit, className = '', children }: Props) => {
  const { t } = useI18n();
  return (
    <div className={`${styles.container} ${className}`}>
      <Typography align="center" variant="h5" className={styles.description}>
        {t('newsletter.launch.business.form.title')}
      </Typography>
      <Formik
        initialValues={InitialValues}
        onSubmit={onSubmit}
        validate={validate}
      >
        {
          () => (
            <Form>
              <SelectField
                name="accountTypes"
                label={t('newsletter.launch.business.form.types.placeholder')}
                options={AccountTypeBusinessOptions.map(option => ({ ...option, label: t(option.label) }))}
                multiple
                className={styles.field}
              />
              <TextField
                type="email"
                name="email"
                label={t('newsletter.launch.business.form.email')}
                variant="outlined"
                className={styles.field}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
              >
                {t('newsletter.launch.business.form.submit')}
              </Button>
            </Form>
          )
        }
      </Formik>
      {children}
    </div>
  );
};

export default LaunchNewsletterFormBusiness;

import { ReactNode } from 'react';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Button from 'components/general/button';
import { FormikErrors } from 'formik/dist/types';
import Typography from 'components/general/typography/Typography';
import { TextField, SelectField } from 'components/general/fields';
import { AccountTypeBusinessOptions } from 'utils/vars/commons/AccountType';
import styles from 'components/public/newsletter/LaunchNewsletterFormBusiness.module.css'

const InitialValues = {
  email: '',
  accountTypes: [],
};

type Props = {
  validate: (values: any) => void | object | Promise<FormikErrors<any>>
  onSubmit: (values: any) => void;
  className?: string;
  children: ReactNode;
};

const LaunchNewsletterFormBusiness = ({ validate, onSubmit, className = '', children }: Props) => {
  const { t } = useI18n();
  return (
    <div className={`${styles.container} ${className}`}>
      <Typography color="inherit" align="center" variant="h5" className={styles.description}>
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
                // label={t(newsletter.launch.business.form.types)}
                label={t('newsletter.launch.business.form.types.placeholder')}
                options={AccountTypeBusinessOptions.map(option => ({ ...option, label: t(option.label) }))}
                labelProp="label"
                valueProp="value"
                multiple
                className={styles.field}
              />
              <TextField
                type="email"
                name="email"
                label={t('newsletter.launch.business.form.email')}
                // placeholder={t(newsletter.launch.business.form.email)}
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

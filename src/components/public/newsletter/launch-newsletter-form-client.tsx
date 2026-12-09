import { ReactNode } from 'react';
import { Form, Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import AccountType from 'utils/vars/commons/account-type';
import TextField from 'components/general/fields/text-field';
import { primaryButtonClass } from 'components/general/button/button-class';

export type LaunchNewsletterValues = { email: string; accountTypes: string[] };

const InitialValues: LaunchNewsletterValues = {
  email: '',
  accountTypes: [AccountType.CLIENT],
};

type Props = {
  validate: (values: LaunchNewsletterValues) => FormikErrors<LaunchNewsletterValues>;
  onSubmit: (values: LaunchNewsletterValues) => Promise<void>;
  children: ReactNode;
};

const LaunchNewsletterFormClient = ({ validate, onSubmit, children }: Props) => {
  const { t } = useI18n();
  return (
    <Formik initialValues={InitialValues} onSubmit={onSubmit} validate={validate}>
      {({ isSubmitting }) => (
        <Form noValidate className="flex flex-col gap-5">
          <h2 className="m-0 text-base font-semibold text-ink">{t('newsletter.launch.client.form.title')}</h2>
          <TextField type="email" name="email" label={t('newsletter.launch.client.form.email')} autoComplete="email" />
          {children}
          <button type="submit" disabled={isSubmitting} className={`${primaryButtonClass} h-12 w-full`}>
            {t('newsletter.launch.client.form.submit')}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default LaunchNewsletterFormClient;

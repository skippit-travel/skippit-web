import { ReactNode } from 'react';
import { Form, Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import { AccountTypeBusinessOptions } from 'utils/vars/commons/account-type';
import { primaryButtonClass } from 'components/general/button/button-class';

export type LaunchNewsletterValues = { email: string; accountTypes: string[] };

const InitialValues: LaunchNewsletterValues = {
  email: '',
  accountTypes: [],
};

type Props = {
  validate: (values: LaunchNewsletterValues) => FormikErrors<LaunchNewsletterValues>;
  onSubmit: (values: LaunchNewsletterValues) => Promise<void>;
  children: ReactNode;
};

const LaunchNewsletterFormBusiness = ({ validate, onSubmit, children }: Props) => {
  const { t } = useI18n();
  return (
    <Formik initialValues={InitialValues} onSubmit={onSubmit} validate={validate}>
      {({ isSubmitting }) => (
        <Form noValidate className="flex flex-col gap-5">
          <h2 className="m-0 text-base font-semibold text-ink">{t('newsletter.launch.business.form.title')}</h2>
          <SelectField
            name="accountTypes"
            label={t('newsletter.launch.business.form.types')}
            placeholder={t('newsletter.launch.business.form.types.placeholder')}
            options={AccountTypeBusinessOptions.map(option => ({ ...option, label: t(option.label) }))}
            multiple
          />
          <TextField type="email" name="email" label={t('newsletter.launch.business.form.email')} autoComplete="email" />
          {children}
          <button type="submit" disabled={isSubmitting} className={`${primaryButtonClass} h-12 w-full`}>
            {t('newsletter.launch.business.form.submit')}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default LaunchNewsletterFormBusiness;

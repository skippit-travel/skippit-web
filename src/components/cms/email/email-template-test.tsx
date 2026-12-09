import Link from 'next/link';
import { useRef } from 'react';
import { ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { FieldArray, Form, Formik, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import type { EmailTemplateTestDef } from 'utils/shapes/cms/email-shapes';
import { iconButtonClass, primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

const validateKey = (value: string) => (value === '' ? 'admin.email.test.key.required' : undefined);
const validateValue = (value: string) => (value === '' ? 'admin.email.test.value.required' : undefined);
const validate = (values: EmailTemplateTestDef) => {
  const errors: FormikErrors<EmailTemplateTestDef> = {};
  if (values.email === '') errors.email = 'admin.email.test.email.required';
  return errors;
};

type Props = {
  title: string;
  templateId: string;
  locales: { label: string; value: string }[];
  initialValues: EmailTemplateTestDef;
  onSubmit: (values: EmailTemplateTestDef, options: { context: string }) => void;
  onLocaleChange: (locale: string) => void;
};

const EmailTemplateTest = ({ title, templateId, locales, initialValues, onSubmit, onLocaleChange }: Props) => {
  const { t } = useI18n();
  const context = useRef('');

  const submitAs = (submitForm: () => void, action: string) => () => {
    context.current = action;
    submitForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validate={validate}
      onSubmit={values => onSubmit(values, { context: context.current })}
      enableReinitialize
    >
      {({ values, setFieldValue, submitForm }) => (
        <Form noValidate className="flex max-w-3xl flex-col gap-6">
          {title && (
            <p className="m-0 text-[15px] text-muted">
              {t('admin.email.test.subject')}
              {' '}
              <span className="font-semibold text-ink">{title}</span>
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-[3fr_2fr]">
            <TextField type="email" name="email" label={t('admin.email.test.email')} required />
            <SelectField
              name="locale"
              label={t('admin.email.test.locale')}
              options={locales}
              onChange={value => {
                setFieldValue('locale', value);
                onLocaleChange(String(value));
              }}
            />
          </div>
          <FieldArray
            name="params"
            render={arrayHelpers => (
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="m-0 text-base font-semibold text-ink">{t('admin.email.test.params')}</h2>
                  <button
                    type="button"
                    onClick={() => arrayHelpers.push({ key: '', value: '' })}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-control border-0 bg-transparent px-3 font-sans text-sm font-semibold text-primary hover:bg-tint"
                  >
                    <Plus className="size-4" aria-hidden />
                    {t('admin.email.test.params.add')}
                  </button>
                </div>
                {values.params.length === 0 ? (
                  <p className="m-0 rounded-panel bg-tint px-5 py-6 text-center text-[15px] text-muted">{t('admin.email.test.params.empty')}</p>
                ) : (
                  <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {values.params.map((param, index) => (
                      <li key={index} className="grid grid-cols-[1fr_auto] items-start gap-3 sm:grid-cols-[1fr_2fr_auto]">
                        <TextField name={`params.${index}.key`} label={t('admin.email.test.key')} validate={validateKey} />
                        <TextField name={`params.${index}.value`} label={t('admin.email.test.value')} validate={validateValue} className="col-start-1 sm:col-start-auto" />
                        <button
                          type="button"
                          onClick={() => arrayHelpers.remove(index)}
                          aria-label={t('admin.email.test.params.remove')}
                          className={`${iconButtonClass} row-start-1 mt-8 text-muted hover:bg-danger-tint hover:text-danger sm:col-start-3`}
                        >
                          <Trash2 className="size-4" aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}
          />
          <div className="flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <Link href={`${ROUTES.CMS_EMAIL_TEMPLATES}/${templateId}`} className="inline-flex items-center gap-1 text-[15px] font-medium text-muted no-underline hover:text-ink">
              <ChevronLeft className="size-4" aria-hidden />
              {t('general.navigate.back')}
            </Link>
            <div className="flex flex-col gap-3 sm:ml-auto sm:flex-row">
              <button type="button" onClick={submitAs(submitForm, 'send')} className={secondaryButtonClass}>{t('admin.email.test.send')}</button>
              <button type="button" onClick={submitAs(submitForm, 'save')} className={primaryButtonClass}>{t('admin.email.test.save')}</button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default EmailTemplateTest;

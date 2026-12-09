import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import * as Tabs from '@radix-ui/react-tabs';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Form, Formik, type FormikHelpers } from 'formik';
import { ChevronDown, ChevronLeft, Plus, Send, Trash2 } from 'lucide-react';
import AceEditor from 'react-ace';
import 'ace-builds/src-noconflict/mode-html';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/ext-language_tools';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/status';
import Alert from 'components/general/alert';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import { menuContentClass, menuItemClass } from 'components/general/menu/menu-class';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import { EmailTemplateFormDef, EmptyTranslation, getEmptyTemplate } from 'utils/shapes/cms/email-shapes';

type SetFieldValue = FormikHelpers<EmailTemplateFormDef>['setFieldValue'];
type TemplateErrors = { event?: string; translations?: string | Record<string, { subject: string }> };

function validate(values: EmailTemplateFormDef) {
  const errors: TemplateErrors = {};
  if (values.event === '') {
    errors.event = 'admin.email.template.event.required';
  }
  if (!values.translations.en) {
    errors.translations = 'admin.email.template.english.required';
    return errors;
  }
  const translations: Record<string, { subject: string }> = {};
  Object.entries(values.translations).forEach(([key, value]) => {
    if (value.subject === '') translations[key] = { subject: 'admin.email.template.subject.required' };
  });
  if (Object.keys(translations).length > 0) errors.translations = translations;
  return errors;
}

type Props = {
  locales: string[];
  template: EmailTemplateFormDef;
  error?: string;
  onSubmit: (values: EmailTemplateFormDef) => void;
};

const EmailTemplateForm = ({ locales, template, error, onSubmit }: Props) => {
  const { t } = useI18n();
  const router = useRouter();
  const [tab, setTab] = useState(Object.keys(template?.translations ?? {})[0] ?? 'en');
  const emptyTemplate = getEmptyTemplate(router.query.event as string);

  const deleteLanguage = (values: EmailTemplateFormDef, setFieldValue: SetFieldValue) => {
    const remaining = Object.keys(values.translations).filter(key => key !== tab);
    if (!remaining.length) {
      setFieldValue('translations', { en: EmptyTranslation });
      setTab('en');
      return;
    }
    const { [tab]: _deleted, ...translations } = values.translations;
    setFieldValue('translations', translations);
    setTab(remaining[0]);
  };

  const addLanguage = (locale: string, setFieldValue: SetFieldValue) => {
    setFieldValue(`translations.${locale}`, EmptyTranslation);
    setTab(locale);
  };

  return (
    <Formik
      initialValues={template ? { ...emptyTemplate, ...template } : emptyTemplate}
      validate={validate}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, errors, setFieldValue }) => {
        const missing = locales.filter(locale => !Object.keys(values.translations).includes(locale));
        return (
          <Form noValidate className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <p className="m-0 flex-1 text-[15px] text-muted">
                {t('admin.email.template.event')}
                {' '}
                <span className="font-semibold text-ink">{values.event}</span>
              </p>
              <SelectField
                name="status"
                label={t('admin.field.status')}
                options={[Status.ACTIVE, Status.DISABLED].map(status => ({ label: status, value: status }))}
                required
                className="sm:w-56"
              />
            </div>
            <Tabs.Root value={tab} onValueChange={setTab} className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 border-b border-line sm:flex-row sm:items-end">
                <Tabs.List aria-label={t('admin.email.template.languages')} className="-mb-px flex flex-1 gap-1 overflow-x-auto">
                  {Object.keys(values.translations).map(locale => (
                    <Tabs.Trigger
                      key={locale}
                      value={locale}
                      className="cursor-pointer border-0 border-b-2 border-transparent bg-transparent px-4 py-2.5 font-sans text-[15px] font-semibold text-muted uppercase hover:text-ink data-[state=active]:border-primary data-[state=active]:text-ink"
                    >
                      {locale}
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>
                <div className="flex gap-2 pb-2">
                  <button
                    type="button"
                    onClick={() => deleteLanguage(values, setFieldValue)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-control border-0 bg-transparent px-3 font-sans text-sm font-semibold text-danger hover:bg-danger-tint"
                  >
                    <Trash2 className="size-4" aria-hidden />
                    {t('admin.email.template.language.delete')}
                  </button>
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger
                      disabled={!missing.length}
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-control border border-line bg-white px-3 font-sans text-sm font-semibold text-ink hover:bg-tint disabled:cursor-default disabled:text-muted"
                    >
                      <Plus className="size-4" aria-hidden />
                      {t('admin.email.template.language.add')}
                      <ChevronDown className="size-4" aria-hidden />
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.Content align="end" sideOffset={8} className={`${menuContentClass} max-h-80 overflow-y-auto`}>
                        {missing.map(locale => (
                          <DropdownMenu.Item key={locale} onSelect={() => addLanguage(locale, setFieldValue)} className={`${menuItemClass} uppercase`}>
                            {locale}
                          </DropdownMenu.Item>
                        ))}
                      </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Root>
                </div>
              </div>
              {Object.keys(values.translations).map(locale => (
                <Tabs.Content key={locale} value={locale} className="flex flex-col gap-5 outline-none">
                  <TextField name={`translations.${locale}.subject`} label={t('admin.email.template.subject')} required />
                  <div className="flex flex-col gap-1.5">
                    <span className="font-sans text-sm font-medium text-ink">{t('admin.email.template.body')}</span>
                    <div className="overflow-hidden rounded-control">
                      <AceEditor
                        placeholder={t('admin.email.template.body.placeholder')}
                        mode="html"
                        theme="monokai"
                        name={`email-template-body-${locale}`}
                        onChange={value => setFieldValue(`translations.${locale}.body`, value)}
                        fontSize={15}
                        showPrintMargin={false}
                        value={values.translations[locale]?.body}
                        width="100%"
                        setOptions={{
                          enableBasicAutocompletion: true,
                          enableLiveAutocompletion: true,
                          enableSnippets: false,
                          showLineNumbers: true,
                          highlightActiveLine: true,
                          tabSize: 4,
                        }}
                      />
                    </div>
                  </div>
                </Tabs.Content>
              ))}
            </Tabs.Root>
            {typeof errors.translations === 'string' && <Alert tone="error">{t(errors.translations)}</Alert>}
            {error && <Alert tone="error">{t(error)}</Alert>}
            <div className="flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
              <Link href={ROUTES.CMS_EMAIL_TEMPLATES} className="inline-flex items-center gap-1 text-[15px] font-medium text-muted no-underline hover:text-ink">
                <ChevronLeft className="size-4" aria-hidden />
                {t('general.navigate.back')}
              </Link>
              <div className="flex flex-col gap-3 sm:ml-auto sm:flex-row">
                {template?.id && (
                  <Link href={`${ROUTES.CMS_EMAIL_TEMPLATES_TEST}/${template.id}`} className={secondaryButtonClass}>
                    <Send className="size-4" aria-hidden />
                    {t('admin.email.template.goToTest')}
                  </Link>
                )}
                <button type="submit" className={primaryButtonClass}>{t('admin.email.template.save')}</button>
              </div>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default EmailTemplateForm;

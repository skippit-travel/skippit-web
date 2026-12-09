import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/layout-cms';
import { useNotification } from 'components/general/notification';
import { useState } from 'react';
import EmailTemplateTest from 'components/cms/email/email-template-test';
import {
  EmailTemplateFormDef,
  EmailTemplateTestDef,
  EmptyTemplateTest,
} from 'utils/shapes/cms/email-shapes';

function transformValues(values: EmailTemplateTestDef) {
  return {
    ...values,
    params: values.params.map(param =>
      param.value.includes('[') && param.value.includes(']') ? { key: param.key, value: JSON.parse(param.value) as unknown } : param
    ),
  };
}

function transformToFormFormat(test: EmailTemplateTestDef) {
  if (!test) return {};
  const testTmp = structuredClone(test);
  testTmp.params = testTmp.params.map(param =>
    param.value.constructor === Array ? { key: param.key, value: JSON.stringify(param.value) } : param
  );
  return testTmp;
}

type TemplateWithTest = EmailTemplateFormDef & { test?: EmailTemplateTestDef };

const EmailTemplateTestWrapper = () => {
  const { t } = useI18n();
  const { enqueueNotification } = useNotification();
  const router = useRouter();
  const { id } = router.query;
  const [locale, setLocale] = useState<string>();
  const { data: template, mutate } = useSWR<TemplateWithTest>(typeof id === 'string' ? paths.adminEmailTemplate(id) : null);

  const onSubmit = async (values: EmailTemplateTestDef, config: { context: string }) => {
    if (typeof id !== 'string') return;
    if (config.context === 'save') {
      await api.put(`${paths.adminEmailTemplatesTest}/${id}`, transformValues(values));
      await mutate();
      enqueueNotification(t('admin.email.test.saved'), { variant: 'success' });
    }
    if (config.context === 'send') {
      await api.post(`${paths.adminEmailTemplatesTest}/${id}`, transformValues(values));
      enqueueNotification(t('admin.email.test.sent'), { variant: 'success' });
    }
  };

  if (!template || typeof id !== 'string') return null;
  const templateLocales = Object.keys(template.translations ?? {});
  const title = template.translations?.[locale ?? template.test?.locale ?? templateLocales[0]]?.subject;
  const locales = templateLocales.map(locale => ({ label: locale, value: locale }));
  const test = { ...EmptyTemplateTest, ...(template.test && transformToFormFormat(template.test)), locale: templateLocales[0] };

  return (
    <LayoutCms title={t('admin.email.test.title', { event: template.event })}>
      <EmailTemplateTest title={title} templateId={id} locales={locales} initialValues={test} onSubmit={onSubmit} onLocaleChange={setLocale} />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplateTestWrapper, [Permission.ADMIN]);

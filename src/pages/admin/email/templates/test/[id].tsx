import { useRouter } from 'next/router';
import { Permission, withAuth } from 'auth';
import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { useState } from 'react';
import EmailTemplateTest from 'components/cms/email/EmailTemplateTest';
import {
  EmailTemplateFormDef,
  EmailTemplateTestDef,
  EmptyTemplateTest,
} from 'utils/shapes/cms/email-shapes';

function transformValues(values: any) {
  const valuesTemp: EmailTemplateTestDef = structuredClone(values);
  valuesTemp.params = valuesTemp.params.map(param => {
    if (param.value.includes('[') && param.value.includes(']')) {
      return { key: param.key, value: JSON.parse(param.value) };
    }
    return param;
  });
  return valuesTemp;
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
  const router = useRouter();
  const { id } = router.query;
  const [locale, setLocale] = useState<string>();
  const { data: template, mutate } = useSWR<TemplateWithTest>(typeof id === 'string' ? paths.adminEmailTemplate(id) : null);

  const onSubmit = async (values: EmailTemplateTestDef, config: { context: string }) => {
    if (typeof id !== 'string') return;
    if (config.context === 'save') {
      await api.put(`${paths.adminEmailTemplatesTest}/${id}`, transformValues(values));
      await mutate();
    }
    if (config.context === 'send') {
      await api.post(`${paths.adminEmailTemplatesTest}/${id}`, transformValues(values));
    }
  };

  if (!template) return null;
  const templateLocales = Object.keys(template.translations ?? {});
  const title = template.translations?.[locale ?? template.test?.locale ?? templateLocales[0]]?.subject;
  const locales = templateLocales.map(locale => ({ label: locale, value: locale }));
  const test = { ...EmptyTemplateTest, ...(template.test && transformToFormFormat(template.test)), locale: templateLocales[0] };

  return (
    <LayoutCms>
      <EmailTemplateTest title={title} locales={locales} initialValues={test} onSubmit={onSubmit} onLocaleChange={setLocale} />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplateTestWrapper, [Permission.ADMIN]);

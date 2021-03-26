import { useState, useEffect, useCallback } from 'react';
import { Permission, withAuth } from 'auth';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import cloneDeep from 'lodash/cloneDeep';
import ROUTES from 'utils/vars/routes';
import LayoutCms from 'components/layout/cms/LayoutCms';
import EmailTemplateTest from 'components/cms/email/email-template-test';

const InitialValues = {
  email: '',
  locale: '',
  params: [],
};

function transformValues(values) {
  const valuesTemp = cloneDeep(values);
  valuesTemp.params = valuesTemp.params.map(param => {
    if (param.value.includes('[') && param.value.includes(']')) {
      return ({ key: param.key, value: JSON.parse(param.value) });
    }
    return param;
  });
  return valuesTemp;
}

function transformToFormFormat(test) {
  if (!test) return {};
  const testTmp = cloneDeep(test);
  testTmp.params = testTmp.params.map(param => (param.value.constructor === Array)
    ? ({ key: param.key, value: JSON.stringify(param.value) })
    : param);
  return testTmp;
}

const EmailTemplateTestWrapper = () => {
  const router = useRouter();
  const [template, setTemplate] = useState(undefined);
  const [title, setTitle] = useState(undefined);
  const [test, setTest] = useState(undefined);
  const [locales, setLocales] = useState([]);
  const back = router.state?.from ?? ROUTES.CMS_EMAIL_TEMPLATES;

  const onLocaleChange = useCallback(locale => {
    setTitle(template?.translations?.[locale]?.subject);
  }, [template]);

  const onSubmit = useCallback((values, config) => {
    if (!router.query.id) return;
    if (config.context === 'save') {
      ajaxService.put(Backend.CMS_EMAIL_TEMPLATES_TEST, transformValues(values), { params: router.query.id })
        .then(() => {});
    }
    if (config.context === 'send') {
      ajaxService.post(Backend.CMS_EMAIL_TEMPLATES_TEST, transformValues(values), { params: router.query.id })
        .then(() => {});
    }
  }, [router.query.id]);

  useEffect(() => {
    if (router.query.id) {
      ajaxService.get(Backend.CMS_EMAIL_TEMPLATES, router.query.id)
        .then(res => {
          setTemplate(res.data);
          setTitle(res.data.translations[res.data.test?.locale ?? Object.keys(res.data.translations ?? {})[0]].subject);
          setLocales(Object.keys(res.data?.translations ?? {}).map(locale => ({ label: locale, value: locale })));

          const testFetched = res.data.test
            ? { ...InitialValues, ...transformToFormFormat(res.data.test) }
            : InitialValues;
          testFetched.locale = Object.keys(res.data.translations ?? {})[0];
          setTest(testFetched);
        });
    }
  }, [router.query.id]);

  if (!test) return null;
  return (
    <LayoutCms>
      <EmailTemplateTest
        title={title}
        back={back}
        locales={locales}
        initialValues={test}
        onSubmit={onSubmit}
        onLocaleChange={onLocaleChange}
      />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplateTestWrapper, [Permission.ADMIN_AUTHORITY]);

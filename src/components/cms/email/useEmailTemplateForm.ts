import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import { useCallback, useEffect, useState } from 'react';
import { EmailTemplateFormDef, getEmptyTemplate } from 'utils/shapes/cms/email-shapes';

type UseEmailTemplateFormProps = {
  error: any,
  locales: string[],
  template: EmailTemplateFormDef,
  onSubmit: (values: EmailTemplateFormDef) => void,
}

export default function useEmailTemplateForm(): UseEmailTemplateFormProps {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const [locales, setLocales] = useState<string[]>([]);
  const [template, setTemplate] = useState<EmailTemplateFormDef>(getEmptyTemplate());

  const onSubmit = useCallback((values: any) => {
    ajaxService.post(Backend.CMS_EMAIL_TEMPLATES, values)
      .then(() => router.push(ROUTES.CMS_EMAIL_TEMPLATES))
      .catch(err => setError(`admin.email.template.form.error.${err?.response?.status}`));
  }, [router]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_LOCALES)
      .then(res => setLocales(res.data));

    if (router.query.id) {
      ajaxService.get(Backend.CMS_EMAIL_TEMPLATES, router.query.id)
        .then(res => setTemplate(res.data));
    }
  }, [router.query]);

  return {
    error,
    locales,
    template,
    onSubmit,
  };
}

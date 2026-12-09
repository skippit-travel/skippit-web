import useSWR, { mutate } from 'swr';
import { useState } from 'react';
import type { AxiosError } from 'axios';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { EmailTemplateFormDef, getEmptyTemplate } from 'utils/shapes/cms/email-shapes';

export default function useEmailTemplateForm() {
  const router = useRouter();
  const { id, event } = router.query;
  const [error, setError] = useState<string>();
  const { data: locales = [] } = useSWR<string[]>(paths.commonsLocales);
  const { data: template = getEmptyTemplate(typeof event === 'string' ? event : undefined) } = useSWR<EmailTemplateFormDef>(typeof id === 'string' ? paths.adminEmailTemplate(id) : null);

  const onSubmit = (values: EmailTemplateFormDef) => {
    const save = values.id ? api.put(paths.adminEmailTemplate(values.id), values) : api.post(paths.adminEmailTemplates, values);
    save
      .then(() => mutate(paths.adminEmailTemplates))
      .then(() => router.push(ROUTES.CMS_EMAIL_TEMPLATES))
      .catch((err: AxiosError) => setError(`admin.email.template.form.error.${err.response?.status}`));
  };

  return { error, locales, template, onSubmit };
}

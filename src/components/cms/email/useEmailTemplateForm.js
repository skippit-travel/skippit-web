import { useRouter } from 'next/router';
import { useCallback, useEffect, useState } from 'react';
import { Backend, ajaxService } from 'actions';
import ROUTES from 'utils/vars/routes';

export default function useEmailTemplateForm() {
  const router = useRouter();
  const [error, setError] = useState(undefined);
  const [locales, setLocales] = useState([]);
  const [events, setEvents] = useState([]);
  const [template, setTemplate] = useState(undefined);

  const onSubmit = useCallback(values => {
    ajaxService.post(Backend.CMS_EMAIL_TEMPLATES, values)
      .then(() => router.push(ROUTES.CMS_EMAIL_TEMPLATES))
      .catch(err => setError(`admin.email.template.form.error.${err?.response?.status}`));
  }, [router]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_LOCALES)
      .then(res => setLocales(res.data));

    ajaxService.get(Backend.CMS_EMAIL_EVENTS, { filter: 'nonset' })
      .then(res => setEvents(res.data.map(event => ({ label: event, value: event }))));

    if (router.query.id) {
      ajaxService.get(Backend.CMS_EMAIL_TEMPLATES, router.query.id)
        .then(res => setTemplate(res.data));
    }
  }, [router.query]);

  return {
    error,
    locales,
    events,
    template,
    onSubmit,
  };
}

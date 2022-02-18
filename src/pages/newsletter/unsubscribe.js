import useI18n from 'i18n/useI18n';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import { HttpResponseCode } from 'utils/vars/commons/http';
import UnsubscribeSuccess from 'components/public/newsletter/UnsubscribeSuccess';
import UnsubscribeNotFound from 'components/public/newsletter/UnsubscribeNotFound';

const UnsubscribePage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [response, setResponse] = useState(null);

  useEffect(() => {
    ajaxService.delete(Backend.NEWSLETTER, { token: router.query.token })
      .then(res => setResponse(HttpResponseCode.OK))
      .catch(err => setResponse(err.response.status));
  }, [router.query.token]);

  if (HttpResponseCode.OK === response) return (
    <UnsubscribeSuccess t={t} />
  )
  else if (HttpResponseCode.NOT_FOUND === response) return (
    <UnsubscribeNotFound t={t} />
  )
  return null;
}

export default UnsubscribePage;
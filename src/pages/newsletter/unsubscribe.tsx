import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { Backend, ajaxService } from 'actions';
import { HttpResponseCode } from 'utils/vars/commons/http';
import UnsubscribeSuccess from 'components/public/newsletter/UnsubscribeSuccess';
import UnsubscribeNotFound from 'components/public/newsletter/UnsubscribeNotFound';

const UnsubscribePage = () => {
  const router = useRouter();
  const [response, setResponse] = useState<HttpResponseCode | null>(null);

  useEffect(() => {
    ajaxService.delete(Backend.NEWSLETTER, { token: router.query.token })
      .then(res => setResponse(HttpResponseCode.OK))
      .catch(err => setResponse(err.response.status));
  }, [router.query.token]);

  if (HttpResponseCode.OK === response) return (
    <UnsubscribeSuccess />
  )
  else if (HttpResponseCode.NOT_FOUND === response) return (
    <UnsubscribeNotFound />
  )
  return null;
}

export default UnsubscribePage;
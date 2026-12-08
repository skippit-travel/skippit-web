import type { AxiosError, AxiosResponse } from 'axios';
import useSWRImmutable from 'swr/immutable';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { HttpResponseCode } from 'utils/vars/commons/http';
import UnsubscribeSuccess from 'components/public/newsletter/unsubscribe-success';
import UnsubscribeNotFound from 'components/public/newsletter/unsubscribe-not-found';

const unsubscribe = ([path, token]: [string, string]) => api.del(path, { token });

const UnsubscribePage = () => {
  const token = useRouter().query.token;
  const { data, error } = useSWRImmutable<AxiosResponse, AxiosError>(
    typeof token === 'string' ? [paths.newsletter, token] : null,
    unsubscribe
  );

  if (data) return <UnsubscribeSuccess />;
  if (error?.response?.status === HttpResponseCode.NOT_FOUND) return <UnsubscribeNotFound />;
  return null;
};

export default UnsubscribePage;

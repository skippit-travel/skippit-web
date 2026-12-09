import type { AxiosError, AxiosResponse } from 'axios';
import useSWRImmutable from 'swr/immutable';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import { HttpResponseCode } from 'utils/vars/commons/http';
import useI18n from 'i18n/use-i18n';
import UnsubscribeMessage from 'components/public/newsletter/unsubscribe-message';

const unsubscribe = ([path, token]: [string, string]) => api.del(path, { token });

const UnsubscribePage = () => {
  const { t } = useI18n();
  const token = useRouter().query.token;
  const { data, error } = useSWRImmutable<AxiosResponse, AxiosError>(
    typeof token === 'string' ? [paths.newsletter, token] : null,
    unsubscribe
  );

  if (data) return <UnsubscribeMessage message={t('newsletter.unsubscribe.success.title')} />;
  if (error?.response?.status === HttpResponseCode.NOT_FOUND) return <UnsubscribeMessage message={t('newsletter.unsubscribe.not-found.title')} />;
  return null;
};

export default UnsubscribePage;

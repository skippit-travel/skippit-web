import useSWRImmutable from 'swr/immutable';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import AuthContainer from 'components/auth/auth-container';

const confirm = ([path, token]: [string, string]) => api.put(path, undefined, { params: { token } });

const ConfirmNewsletterPage = () => {
  const { t } = useI18n();
  const { token } = useRouter().query;
  const hasToken = typeof token === 'string';
  const { data, error } = useSWRImmutable(hasToken ? [paths.newsletter, token] : null, confirm);

  if (error || !hasToken) return <AuthContainer title={t('newsletter.confirm.failed.title')} subtitle={t('newsletter.confirm.failed.text')} />;
  if (!data) return <AuthContainer title={t('newsletter.confirm.pending')} />;
  return <AuthContainer title={t('newsletter.confirm.done.title')} subtitle={t('newsletter.confirm.done.text')} />;
};

export default ConfirmNewsletterPage;

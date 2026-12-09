import Link from 'next/link';
import useSWRImmutable from 'swr/immutable';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import AuthContainer from 'components/auth/auth-container';
import { authButtonClass } from 'components/auth/auth-components';

const confirm = ([path, token]: [string, string]) => api.put(path, undefined, { params: { token } });

const VerifyEmailPage = () => {
  const { t } = useI18n();
  const { token } = useRouter().query;
  const { data, error } = useSWRImmutable(typeof token === 'string' ? [paths.authConfirm, token] : null, confirm);

  if (error) return <AuthContainer title={t('auth.verify.failed.title')} subtitle={t('auth.verify.failed.text')} />;
  if (!data) return <AuthContainer title={t('auth.verify.pending')} />;
  return (
    <AuthContainer title={t('auth.verify.done.title')} subtitle={t('auth.verify.done.text')}>
      <Link href={ROUTES.HOME} className={`${authButtonClass} w-full`}>{t('auth.verify.done.continue')}</Link>
    </AuthContainer>
  );
};

export default VerifyEmailPage;

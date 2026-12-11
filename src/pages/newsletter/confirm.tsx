import { useState } from 'react';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import Alert from 'components/general/alert';
import AuthContainer from 'components/auth/auth-container';
import { authButtonClass } from 'components/auth/auth-components';

const ConfirmNewsletterPage = () => {
  const { t } = useI18n();
  const { token } = useRouter().query;
  const [status, setStatus] = useState<'saving' | 'confirmed' | 'failed'>();

  const confirm = () => {
    setStatus('saving');
    api.put(paths.newsletter, undefined, { params: { token } })
      .then(() => setStatus('confirmed'), () => setStatus('failed'));
  };

  if (status === 'confirmed') return <AuthContainer title={t('newsletter.confirm.done.title')} subtitle={t('newsletter.confirm.done.text')} />;
  return (
    <AuthContainer title={t('newsletter.confirm.title')} subtitle={t('newsletter.confirm.subtitle')}>
      <div className="flex flex-col gap-5">
        {status === 'failed' && <Alert tone="error">{t('newsletter.confirm.failed')}</Alert>}
        <button type="button" disabled={status === 'saving'} onClick={confirm} className={authButtonClass}>
          {t('newsletter.confirm.submit')}
        </button>
      </div>
    </AuthContainer>
  );
};

export default ConfirmNewsletterPage;

import { useState } from 'react';
import { Formik } from 'formik';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import AuthContainer from 'components/auth/auth-container';
import { AuthForm, AuthSubmitButton } from 'components/auth/auth-components';
import { useNotification } from 'components/general/notification';

const ConfirmNewsletterPage = () => {
  const { t } = useI18n();
  const { token } = useRouter().query;
  const [confirmed, setConfirmed] = useState(false);
  const { notifyError } = useNotification();

  const confirm = () =>
    api.put(paths.newsletter, undefined, { params: { token } })
      .then(() => setConfirmed(true), () => notifyError('newsletter.confirm.failed'));

  if (confirmed) return <AuthContainer title={t('newsletter.confirm.done.title')} subtitle={t('newsletter.confirm.done.text')} />;
  return (
    <AuthContainer title={t('newsletter.confirm.title')} subtitle={t('newsletter.confirm.subtitle')}>
      <Formik initialValues={{}} onSubmit={confirm}>
        {({ isSubmitting }) => (
          <AuthForm>
            <AuthSubmitButton disabled={isSubmitting}>{t('newsletter.confirm.submit')}</AuthSubmitButton>
          </AuthForm>
        )}
      </Formik>
    </AuthContainer>
  );
};

export default ConfirmNewsletterPage;

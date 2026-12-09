import { ReactNode } from 'react';
import useI18n from 'i18n/use-i18n';
import AuthContainer from 'components/auth/auth-container';

const LaunchNewsletterLayout = ({ children }: { children: ReactNode }) => {
  const { t } = useI18n();
  return (
    <AuthContainer title={t('newsletter.launch.title')} subtitle={t('newsletter.launch.subtitle')}>
      <div className="flex flex-col gap-8">
        {children}
        <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm leading-relaxed text-muted">
          <p className="m-0">{t('newsletter.launch.mission')}</p>
          <p className="m-0">{t('newsletter.launch.join')}</p>
        </div>
      </div>
    </AuthContainer>
  );
};

export default LaunchNewsletterLayout;

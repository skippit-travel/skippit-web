import useI18n from 'i18n/use-i18n';
import LegalPage from 'components/legal/legal-page';

const CookiesPage = () => {
  const { t } = useI18n();
  return (
    <LegalPage title={t('legal.cookies.title')} description="meta.cookies.description">
      <p>{t('legal.cookies.p1')}</p>
      <p>{t('legal.cookies.p2')}</p>
    </LegalPage>
  );
};

export default CookiesPage;

import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';

const TermsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault title="Privacy Policy">
      <Typography variant="h3">Privacy Policy</Typography>
      <p>{t('legal.privacy.p1')}</p>
      <p>{t('legal.privacy.p2')}</p>
    </LayoutDefault>
  );
}

export default TermsPage;
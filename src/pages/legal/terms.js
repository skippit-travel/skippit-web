import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';

const TermsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault title="Terms & Conditions">
      <Typography variant="h3">Terms & Conditions</Typography>
      <p>{t('legal.terms.p1')}</p>
      <p>{t('legal.terms.p2')}</p>
    </LayoutDefault>
  );
}

export default TermsPage;
import useI18n from 'i18n/use-i18n';
import LayoutDefault from 'components/layout/layout-default';
import Typography from '@mui/material/Typography';

const TermsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault title="Cookie Policy">
      <Typography variant="h3">Cookie Policy</Typography>
      <p>{t('legal.cookies.p1')}</p>
      <p>{t('legal.cookies.p2')}</p>
    </LayoutDefault>
  );
}

export default TermsPage;
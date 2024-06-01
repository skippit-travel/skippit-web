import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';

const BusinessBookingsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault isBusinessView>
      <Typography variant="h5" component="h3" gutterBottom>{t('BusinessDashboard.title')}</Typography>
    </LayoutDefault>
  );
};

export default withAuth(BusinessBookingsPage);

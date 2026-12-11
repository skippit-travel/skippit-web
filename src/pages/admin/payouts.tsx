import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useAdminPayouts from 'hooks/cms/use-admin-payouts';
import LayoutCms from 'components/layout/cms/layout-cms';
import PayoutsTable from 'components/cms/payouts-table';

const AdminPayoutsPage = () => {
  const { t } = useI18n();
  const { payouts, onPay, onUndo } = useAdminPayouts();
  return (
    <LayoutCms title={t('admin.nav.payouts')}>
      <PayoutsTable payouts={payouts} onPay={onPay} onUndo={onUndo} />
    </LayoutCms>
  );
};

export default withAuth(AdminPayoutsPage, [Permission.ADMIN]);

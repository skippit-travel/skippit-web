import { withAuth } from 'auth';
import { useCallback } from 'react';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import AddBankAccount from 'components/settings/payout/AddBankAccount';

const PayoutSettingsPage = () => {
  const router = useRouter();

  const onSubmit = useCallback((values: any) => {
    ajaxService.post(Backend.SETTINGS_PAYMENTS_PAYOUTS, values)
      .then(() => router.push(ROUTES.SETTINGS_PAYOUT));
  }, [router]);

  return (
    <LayoutDefault>
      <Breadcrumb />
      <AddBankAccount
        onSubmit={onSubmit}
      />
    </LayoutDefault>
  );
};

export default withAuth(PayoutSettingsPage);

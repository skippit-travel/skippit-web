import withAuth from 'auth/with-auth';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/layout-default';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import AddBankAccount, { type BankAccountValues } from 'components/settings/payout/add-bank-account';

const PayoutSettingsPage = () => {
  const router = useRouter();

  const onSubmit = (values: BankAccountValues) => {
    api.post(paths.settingsPayouts, values)
      .then(() => router.push(ROUTES.SETTINGS_PAYOUT));
  };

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

import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import SettingsLayout from 'components/settings/settings-layout';
import AddBankAccount, { type BankAccountValues } from 'components/settings/payout/add-bank-account';

const PayoutSettingsPage = () => {
  const { t } = useI18n();
  const router = useRouter();

  const onSubmit = (values: BankAccountValues) => {
    api.post(paths.settingsPayouts, values).then(() => router.push(ROUTES.SETTINGS_PAYOUT));
  };

  return (
    <SettingsLayout title={t('settings.payout.add.bank.account.title')}>
      <AddBankAccount onSubmit={onSubmit} />
    </SettingsLayout>
  );
};

export default withAuth(PayoutSettingsPage);

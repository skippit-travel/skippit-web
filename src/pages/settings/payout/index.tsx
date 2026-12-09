import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import PayoutDef from 'utils/shapes/settings/payout-def';
import SettingsList from 'components/settings/settings-list';
import SettingsLayout from 'components/settings/settings-layout';

const SettingsPayoutPage = () => {
  const { t } = useI18n();
  const { data: payouts, mutate } = useSWR<PayoutDef[]>(paths.settingsPayouts);

  const onDelete = (id: number) => {
    api.del(paths.settingsPayout(id)).then(() => mutate());
  };

  return (
    <SettingsLayout title={t('settings.payout.title')}>
      {payouts && (
        <SettingsList
          items={payouts.map(payout => ({ id: payout.id, label: payout.bankName }))}
          emptyLabel={t('settings.payout.empty')}
          addHref={ROUTES.SETTINGS_PAYOUT_ADD}
          addLabel={t('settings.payout.options.add')}
          onDelete={onDelete}
        />
      )}
    </SettingsLayout>
  );
};

export default withAuth(SettingsPayoutPage);

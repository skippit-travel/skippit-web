import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Card from 'components/general/card';
import useSWR from 'swr';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Link from 'next/link';
import AddIcon from '@mui/icons-material/Add';
import PayoutDef from 'utils/shapes/settings/payout-def';
import LayoutDefault from 'components/layout/layout-default';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import PayoutOption from 'components/settings/payout/payout-option';
import styles from 'pages/settings/payout/settings-payout-page.module.scss';

const SettingsPayoutPage = () => {
  const { t } = useI18n();
  const { data: payouts, mutate } = useSWR<PayoutDef[]>(paths.settingsPayouts);

  const onDelete = (id: number) => () => {
    api.del(paths.settingsPayout(id)).then(() => mutate());
  };

  return (
    <LayoutDefault>
      <Breadcrumb />
      <div className={styles.container}>
        {
          payouts?.map(payout => (
            <Card key={payout.id} className={styles.item}>
              <PayoutOption
                bankName={payout.bankName}
                onDelete={onDelete(payout.id)}
              />
            </Card>
          ))
        }
        <Link href={ROUTES.SETTINGS_PAYOUT_ADD} className={styles.addPayout}>
          <Card className={styles.item}>
            {t('settings.payout.options.add')}
            <AddIcon className={styles.addIcon} />
          </Card>
        </Link>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(SettingsPayoutPage);

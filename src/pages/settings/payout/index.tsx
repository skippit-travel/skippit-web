import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Card from 'components/general/Card';
import { Backend, ajaxService } from 'actions';
import Link from 'components/general/link/Link';
import { AddIcon } from 'components/general/icons';
import PayoutDef from 'utils/shapes/settings/PayoutDef';
import { useState, useEffect, useCallback } from 'react';
import LayoutDefault from 'components/layout/LayoutDefault';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import PayoutOption from 'components/settings/payout/PayoutOption';
import styles from 'pages/settings/payout/SettingsPayoutPage.module.css';

const SettingsPayoutPage = () => {
  const { t } = useI18n();
  const [payouts, setPayouts] = useState<PayoutDef[]>([]);

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_PAYMENTS_PAYOUTS)
      .then(res => setPayouts(res.data));
  }, []);

  const onDelete = useCallback((id: number) => () => {
    ajaxService.delete(Backend.SETTINGS_PAYMENTS_PAYOUTS, id)
      .then(() => setPayouts((state: PayoutDef[]) => state.filter(s => s.id !== id)));
  }, []);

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

import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import AddBankAccount from 'components/settings/payout/AddBankAccount';

const PayoutSettingsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault>
      <AddBankAccount t={t} />
    </LayoutDefault>
  );
};

export default PayoutSettingsPage;

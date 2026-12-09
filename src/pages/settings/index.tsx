import { Building2, CreditCard, LockKeyhole } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { checkPermissions, useAuthenticated } from 'auth/auth-store';
import SettingsItem from 'components/settings/settings-item';
import SettingsLayout from 'components/settings/settings-layout';

const SettingsPage = () => {
  const { t } = useI18n();
  const { authorities } = useAuthenticated();
  const isBusiness = checkPermissions(authorities, [Permission.BUSINESS]);
  return (
    <SettingsLayout title={t('settings.title')}>
      <div className="flex flex-col gap-3">
        <SettingsItem
          href={ROUTES.SETTINGS_PERSONAL}
          icon={LockKeyhole}
          title={t('settings.personal.security.title')}
          description={t('settings.personal.security.description')}
        />
        {isBusiness && (
          <SettingsItem href={ROUTES.SETTINGS_COMPANIES} icon={Building2} title={t('settings.companies.title')} description={t('settings.companies.description')} />
        )}
        {isBusiness && (
          <SettingsItem href={ROUTES.SETTINGS_PAYOUT} icon={CreditCard} title={t('settings.payout.title')} description={t('settings.payout.description')} />
        )}
      </div>
    </SettingsLayout>
  );
};

export default withAuth(SettingsPage);

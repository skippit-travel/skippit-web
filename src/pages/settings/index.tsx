import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/LayoutDefault';
import SettingsItem from 'components/settings/SettingsItem';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import { AuthUtils, Permission, useAuthenticated, withAuth } from 'auth';
import LockIcon from '@mui/icons-material/Lock';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import styles from 'pages/settings/SettingsPage.module.scss';

const SettingsPage = () => {
  const { t } = useI18n();
  const { authorities } = useAuthenticated();
  return (
    <LayoutDefault>
      <Breadcrumb />
      <div className={styles.container}>
        <SettingsItem
          href={ROUTES.SETTINGS_PERSONAL}
          icon={<LockIcon />}
          title={t('settings.personal.security.title')}
          description={t('settings.personal.security.description')}
        />
        {AuthUtils.checkPermissions(authorities, [Permission.BUSINESS]) && (
          <SettingsItem
            href={ROUTES.SETTINGS_COMPANIES}
            icon={<BusinessCenterIcon />}
            title={t('settings.companies.title')}
            description={t('settings.companies.description')}
          />
        )}
        {AuthUtils.checkPermissions(authorities, [Permission.BUSINESS]) && (
          <SettingsItem
            href={ROUTES.SETTINGS_PAYOUT}
            icon={<CreditCardIcon />}
            title={t('settings.payout.title')}
            description={t('settings.payout.description')}
          />
        )}
      </div>
    </LayoutDefault>
  );
};

export default withAuth(SettingsPage);

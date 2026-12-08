import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import LayoutDefault from 'components/layout/layout-default';
import SettingsItem from 'components/settings/settings-item';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { checkPermissions, useAuthenticated } from 'auth/auth-store';
import LockIcon from '@mui/icons-material/Lock';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import styles from 'pages/settings/settings-page.module.scss';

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
        {checkPermissions(authorities, [Permission.BUSINESS]) && (
          <SettingsItem
            href={ROUTES.SETTINGS_COMPANIES}
            icon={<BusinessCenterIcon />}
            title={t('settings.companies.title')}
            description={t('settings.companies.description')}
          />
        )}
        {checkPermissions(authorities, [Permission.BUSINESS]) && (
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

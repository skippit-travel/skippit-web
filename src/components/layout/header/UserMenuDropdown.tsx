import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/Permission';
import Link from 'components/general/link/Link';
import { useState, SyntheticEvent } from 'react';
import { Menu, MenuItem } from 'components/general/menu';
import {
  MenuIcon,
  SailingIcon,
  SettingsIcon,
  ExitToAppIcon,
  DashboardIcon,
  AccountCircleIcon,
  EmailOutlinedIcon,
  AdminPanelSettingsIcon,
} from 'components/general/icons';
import styles from 'components/layout/header/UserMenuDropdown.module.css';

type Props = {
  authorities?: string[];
  onLogout: () => void;
};

const UserMenuDropdown = ({ authorities = [], onLogout }: Props) => {
  const { t } = useI18n();
  const [anchorEl, setAnchorEl] = useState<Element | null>(null);
  const handleClick = (event: SyntheticEvent) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  return (
    <>
      <button aria-controls="my-account-dropdown" aria-haspopup="true" onClick={handleClick} className={styles.trigger}>
        <MenuIcon />
        <AccountCircleIcon />
      </button>
      <Menu
        id="my-account-dropdown"
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
        className={styles.menu}
        disableScrollLock
      >
        {authorities.includes(Permission.ADMIN) && (
          <MenuItem onClick={handleClose}>
            <Link href={ROUTES.ADMIN_PANEL} className={styles.menuLink}>
              <AdminPanelSettingsIcon />
              {t('header.user.menu.admin')}
            </Link>
          </MenuItem>
        )}
        {authorities.includes(Permission.BUSINESS) && (
          <MenuItem onClick={handleClose}>
            <Link href={ROUTES.BUSINESS_DASHBOARD} className={styles.menuLink}>
              <DashboardIcon />
              {t('header.user.menu.dashboard')}
            </Link>
          </MenuItem>
        )}
        <MenuItem onClick={handleClose}>
          <Link href={ROUTES.MESSAGES} className={styles.menuLink}>
            <EmailOutlinedIcon />
            {t('header.user.menu.messages')}
          </Link>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Link href={ROUTES.TRIPS} className={styles.menuLink}>
            <SailingIcon />
            {t('header.user.menu.trips')}
          </Link>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Link href={ROUTES.SETTINGS} className={styles.menuLink}>
            <SettingsIcon />
            {t('header.user.menu.settings')}
          </Link>
        </MenuItem>
        <MenuItem>
          <button type="button" tabIndex={0} onClick={onLogout} className={styles.logout}>
            <ExitToAppIcon />
            {t('header.user.menu.logout')}
          </button>
        </MenuItem>
      </Menu>
    </>
  );
};

export default UserMenuDropdown;

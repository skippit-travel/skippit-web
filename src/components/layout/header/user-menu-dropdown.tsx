import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/permission';
import Link from 'next/link';
import { useState, SyntheticEvent } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import SailingIcon from '@mui/icons-material/Sailing';
import SettingsIcon from '@mui/icons-material/Settings';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import styles from 'components/layout/header/user-menu-dropdown.module.scss';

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

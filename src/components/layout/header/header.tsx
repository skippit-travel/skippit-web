import { useState } from 'react';
import Permission from 'auth/permission';
import useI18n from 'i18n/use-i18n';
import useLogout from 'hooks/auth/use-logout';
import ROUTES from 'utils/vars/routes';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import SignUpModal from 'components/auth/register/sign-up-modal';
import Button from '@mui/material/Button';
import LinkButton from 'components/general/button/link-button';
import useCreateDraftSkipper from 'hooks/listings/use-create-draft-skipper';
import UserMenuDropdown from 'components/layout/header/user-menu-dropdown';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ListAltIcon from '@mui/icons-material/ListAlt';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import styles from 'components/layout/header/header.module.scss';

type Props = {
  isAuthenticated: boolean;
  authorities?: string[];
  isBusinessView?: boolean;
  className?: string;
};

const Header = ({ isAuthenticated = false, authorities = [], isBusinessView = false, className = '' }: Props) => {
  const { t } = useI18n();
  const logout = useLogout();
  const pathname = usePathname();
  const createDraftSkipper = useCreateDraftSkipper();
  const [modalVisibility, setModalVisibility] = useState(false);

  const handleSignupClick = () => setModalVisibility(true);
  const handleClose = () => setModalVisibility(false);

  return (
    <div className={`${styles.container} ${className}`}>
      <header className={styles.header}>
        <Link href={ROUTES.HOME} className={styles.logo}>
          Skippit
        </Link>
        <ul className={styles.menuCentral}>
          {
            authorities.includes(Permission.BUSINESS) && isBusinessView && (
              <>
                <li className={`${styles.menuItem} ${ROUTES.BUSINESS_DASHBOARD === pathname ? styles.isActive : ''}`}>
                  <Link href={ROUTES.BUSINESS_DASHBOARD} className={styles.menuLink}>
                    <DashboardIcon />
                    <span>{t('Header.dashboard')}</span>
                  </Link>
                </li>
                <li className={`${styles.menuItem} ${pathname?.startsWith(ROUTES.BUSINESS_MESSAGES) ? styles.isActive : ''}`}>
                  <Link href={ROUTES.BUSINESS_MESSAGES} className={styles.menuLink}>
                    <EmailOutlinedIcon />
                    <span>{t('Header.messages')}</span>
                  </Link>
                </li>
                <li className={`${styles.menuItem} ${pathname?.startsWith(ROUTES.BUSINESS_LISTINGS) ? styles.isActive : ''}`}>
                  <Link href={ROUTES.BUSINESS_LISTINGS} className={styles.menuLink}>
                    <ListAltIcon />
                    <span>{t('Header.listings')}</span>
                  </Link>
                </li>
                <li className={`${styles.menuItem} ${pathname?.startsWith(ROUTES.BUSINESS_BOOKINGS) ? styles.isActive : ''}`}>
                  <Link href={ROUTES.BUSINESS_BOOKINGS} className={styles.menuLink}>
                    <EmailOutlinedIcon />
                    <span>{t('Header.bookings')}</span>
                  </Link>
                </li>
              </>
            )
          }
        </ul>
        <ul className={styles.menuRight}>
          {
            (!isAuthenticated || !authorities.includes(Permission.BUSINESS)) && (
              <li className={`${styles.menuItem} ${styles.becomeSkipperMenuItem}`}>
                {isAuthenticated &&
                  <LinkButton onClick={createDraftSkipper}>
                    {t('header.become.skipper')}
                  </LinkButton>
                }
                {!isAuthenticated &&
                  <Link
                    passHref
                    style={{ textDecoration: 'none' }}
                    href={ROUTES.REGISTER_SKIPPER}
                  >
                    {t('header.become.skipper')}
                  </Link>
                }
              </li>
            )
          }
          {
            !isAuthenticated && (
              <>
                <Link href={ROUTES.AUTH_LOGIN} passHref legacyBehavior>
                  <Button color="inherit">
                    {t('header.login')}
                  </Button>
                </Link>
                <Button color="inherit" variant="outlined" onClick={handleSignupClick}>
                  {t('header.register')}
                </Button>
              </>
            )
          }
          {
            isAuthenticated && (
              <UserMenuDropdown
                authorities={authorities}
                onLogout={logout}
              />
            )
          }
        </ul>
        <SignUpModal visible={modalVisibility} handleClose={handleClose} />
      </header>
      <div className={styles.shadow} />
    </div>
  );
};

export default Header;

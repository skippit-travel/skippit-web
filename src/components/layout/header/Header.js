import PropTypes from 'prop-types';
import { useState } from 'react';
import NextLink from 'next/link';
import useI18n from 'i18n/useI18n';
import useLogout from 'auth/useLogout';
import ROUTES from 'utils/vars/routes';
import { usePathname } from 'next/navigation';
import Link from 'components/general/link/Link';
import { Permission, PermissionShape } from 'auth';
import SignUpModal from 'components/auth/register/SignUpModal';
import Button, { LinkButton } from 'components/general/button';
import useCreateDraftSkipper from 'hooks/listings/useCreateDraftSkipper';
import UserMenuDropdown from 'components/layout/header/UserMenuDropdown';
import { DashboardIcon, ListAltIcon, EmailOutlinedIcon, PersonOutlineOutlinedIcon } from 'components/general/icons';
import styles from 'components/layout/header/Header.module.scss';

const Header = ({ isAuthenticated = false, authorities = [], isBusinessView = false, className = '' }) => {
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
        <NextLink href={ROUTES.HOME} className={styles.logo}>
          Skippit
        </NextLink>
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
                  <NextLink
                    passHref
                    style={{ textDecoration: 'none' }}
                    href={ROUTES.REGISTER_SKIPPER}
                  >
                    {t('header.become.skipper')}
                  </NextLink>
                }
              </li>
            )
          }
          {
            !isAuthenticated && (
              <>
                <NextLink href={ROUTES.AUTH_LOGIN} passHref legacyBehavior>
                  <Button color="inherit" startIcon={<PersonOutlineOutlinedIcon />}>
                    {t('header.login')}
                  </Button>
                </NextLink>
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

Header.propTypes = {
  isAuthenticated: PropTypes.bool,
  authorities: PropTypes.arrayOf(PermissionShape),
  isBusinessView: PropTypes.bool,
  className: PropTypes.string,
};

export default Header;

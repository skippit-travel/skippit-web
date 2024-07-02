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
import styled from 'styled-components';

const ContainerSC = styled.div`
  position: relative;
`;

const HeaderSC = styled.header`
  height: 56px;
  padding: 0 ${props => props.theme.space.external};
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  background-color: white;
  color: ${props => props.theme.palette.primary.main};

  ${(props) => props.theme.media.desktop`
    flex-flow: row nowrap;
    justify-content: space-between;
  `}

  .header {
    &__menu { 
      margin-left: auto;
    }

    &__logo {
      font-size: 1.5em;
      a {
        text-decoration: none;
      }
    }
  }
`;
const LogoSC = styled(NextLink)`
  font-size: 1.5em;
  text-decoration: none;
`;
const MenuCentralSC = styled.ul`
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.small};
`;
const MenuRightSC = styled.ul`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.small};
`;
const MenuItemSC = styled.li`
  color: #6A6A6A;
  &.is-active {
    color: #222222;
  }
  &.is-active a > span {
    position: relative;
  }
  &.is-active a > span::before {
    content: '';
    width: 15px;
    height: 3px;
    background-color: #000;
    border-radius: 10px;
    position: absolute;
    bottom: -6px;
    left: 45%;
    transform: translateX(-45%);
  }
`;
const MenuLinkSC = styled(Link)`
  padding: 10px 16px;
  display: flex;
  align-items: center;
  font-size: 15px;
  text-decoration: none;
  border-radius: 40px;
  &:hover {
    background: #F7F7F7;
    cursor: pointer;
  }
  svg {
    margin-right: 5px;
  }
`;
const BecomeASkipperMenuItemSC = styled(MenuItemSC)`
  display: none;
  color: #222222;
  ${(props) => props.theme.media.tablet`
    display: block;
  `}
`;
const ShadowSC = styled.div`
  position: absolute;
  height: 7px;
  left: 0;
  right: 0;
  bottom: -6px;
  z-index: 0;
  box-sizing: border-box;
  background-image: url('/img/shadow.png');
  background-repeat: repeat-x;
  background-size: 1px 7px;
`;

const Header = ({ isAuthenticated = false, authorities = [], isBusinessView = false, className = '' }) => {
  const { t } = useI18n();
  const logout = useLogout();
  const pathname = usePathname();
  const createDraftSkipper = useCreateDraftSkipper();
  const [modalVisibility, setModalVisibility] = useState(false);

  const handleSignupClick = () => {
    setModalVisibility(true);
  };

  const handleClose = () => {
    setModalVisibility(false);
  };

  return (
    <ContainerSC className={className}>
      <HeaderSC>
        <LogoSC href={ROUTES.HOME}>
          Skippit
        </LogoSC>
        <MenuCentralSC>
          {
            authorities.includes(Permission.BUSINESS) && isBusinessView && (
              <>
                <MenuItemSC className={ROUTES.BUSINESS_DASHBOARD === pathname ? 'is-active' : ''}>
                  <MenuLinkSC href={ROUTES.BUSINESS_DASHBOARD}>
                    <DashboardIcon />
                    <span>{t('Header.dashboard')}</span>
                  </MenuLinkSC>
                </MenuItemSC>
                <MenuItemSC className={pathname.startsWith(ROUTES.BUSINESS_MESSAGES) ? 'is-active' : ''}>
                  <MenuLinkSC href={ROUTES.BUSINESS_MESSAGES}>
                    <EmailOutlinedIcon />
                    <span>{t('Header.messages')}</span>
                  </MenuLinkSC>
                </MenuItemSC>
                <MenuItemSC className={pathname.startsWith(ROUTES.BUSINESS_LISTINGS) ? 'is-active' : ''}>
                  <MenuLinkSC href={ROUTES.BUSINESS_LISTINGS}>
                    <ListAltIcon />
                    <span>{t('Header.listings')}</span>
                  </MenuLinkSC>
                </MenuItemSC>
                <MenuItemSC className={pathname.startsWith(ROUTES.BUSINESS_BOOKINGS) ? 'is-active' : ''}>
                  <MenuLinkSC href={ROUTES.BUSINESS_BOOKINGS}>
                    <EmailOutlinedIcon />
                    <span>{t('Header.bookings')}</span>
                  </MenuLinkSC>
                </MenuItemSC>
              </>
            )
          }
        </MenuCentralSC>
        <MenuRightSC>
          {
            (!isAuthenticated || !authorities.includes(Permission.BUSINESS)) && (
              <BecomeASkipperMenuItemSC>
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
              </BecomeASkipperMenuItemSC>
            )
          }
          {
            !isAuthenticated && (
              <>
                {/*<MenuItemSC>*/}
                  <NextLink href={ROUTES.AUTH_LOGIN} passHref legacyBehavior>
                    <Button color="inherit" startIcon={<PersonOutlineOutlinedIcon />}>
                      {t('header.login')}
                    </Button>
                  </NextLink>
                {/*</MenuItemSC>*/}
                {/*<MenuItemSC>*/}
                  <Button color="inherit" variant="outlined" onClick={handleSignupClick}>
                    {t('header.register')}
                  </Button>
                {/*</MenuItemSC>*/}
              </>
            )
          }
          {
            isAuthenticated && (
              <UserMenuDropdown
                authorities={authorities}
                onLogout={logout}
                t={t}
              />
            )
          }
        </MenuRightSC>
        <SignUpModal visible={modalVisibility} handleClose={handleClose} />
      </HeaderSC>
      <ShadowSC />
    </ContainerSC>
  );
};

Header.propTypes = {
  isAuthenticated: PropTypes.bool,
  authorities: PropTypes.arrayOf(PermissionShape),
  isBusinessView: PropTypes.bool,
  className: PropTypes.string,
};

export default Header;

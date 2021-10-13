import PropTypes from 'prop-types';
import { useState } from 'react';
import { Permission, PermissionShape } from 'auth';
import ROUTES from 'utils/vars/routes';
import NextLink from 'next/link';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import Link from 'components/general/link/Link';
import Button from 'components/general/button';
import SignUpModal from 'components/auth/register/SignUpModal';
import UserMenuDropdown from 'components/layout/header/UserMenuDropdown';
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

  ${(props) => props.theme.breakpoints.desktop`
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

const MenuUl = styled.ul`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.small};
`;

const MenuItem = styled.li`
  padding: 0 5px;
  a {
    text-decoration: none;
  }
`;

const BecomeASkipperMenuItemSC = styled(MenuItem)`
  display: none;
  ${(props) => props.theme.breakpoints.tablet`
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

const Header = ({ isAuthenticated, authorities, onLogout, className, t }) => {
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
        <div className="header__logo">
          <NextLink href="/">
            Skippit
          </NextLink>
        </div>
        <div className="header__menu">
          <MenuUl>
            {/* { */}
            {/*  authorities.includes(Permission.BUSINESS) && ( */}
            {/*    <MenuItem> */}
            {/*      <MenuLinkSC href={ROUTES.BUSINESS_LISTINGS}> */}
            {/*        {t('header.listings')} */}
            {/*      </MenuLinkSC> */}
            {/*    </MenuItem> */}
            {/*  ) */}
            {/* } */}
            {/* { */}
            {/*  authorities.includes(Permission.BUSINESS) && ( */}
            {/*    <MenuItem> */}
            {/*      <MenuLinkSC href="/business/profile/listing/availability"> */}
            {/*        Availability */}
            {/*      </MenuLinkSC> */}
            {/*    </MenuItem> */}
            {/*  ) */}
            {/* } */}
            {
              (!isAuthenticated || !authorities.includes(Permission.BUSINESS)) && (
                <BecomeASkipperMenuItemSC>
                  <NextLink
                    passHref
                    style={{ textDecoration: 'none' }}
                    href={!isAuthenticated ? ROUTES.REGISTER_SKIPPER : ROUTES.BUSINESS_PROFILE_LISTING_LICENCE}
                  >
                    {t('header.become.skipper')}
                  </NextLink>
                </BecomeASkipperMenuItemSC>
              )
            }
            {
              !isAuthenticated
              && (
                <>
                  <MenuItem>
                    <NextLink href={ROUTES.AUTH_LOGIN} passHref>
                      <Button color="inherit" startIcon={<PersonOutlineOutlinedIcon />}>
                        {t('header.login')}
                      </Button>
                    </NextLink>
                  </MenuItem>
                  <MenuItem>
                    <Button color="inherit" variant="outlined" onClick={handleSignupClick}>
                      {t('header.register')}
                    </Button>
                  </MenuItem>
                </>
              )
            }
            {
              isAuthenticated
              && (
                <UserMenuDropdown
                  authorities={authorities}
                  onLogout={onLogout}
                  t={t}
                />
              )
            }
          </MenuUl>
        </div>
        <SignUpModal visible={modalVisibility} handleClose={handleClose} />
      </HeaderSC>
      <ShadowSC />
    </ContainerSC>
  );
};

Header.propTypes = {
  isAuthenticated: PropTypes.bool,
  authorities: PropTypes.arrayOf(PermissionShape),
  onLogout: PropTypes.func.isRequired,
  className: PropTypes.string,
  t: PropTypes.func.isRequired,
};
Header.defaultProps = {
  isAuthenticated: false,
  authorities: [],
  className: '',
};

export default Header;

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import styled from 'styled-components';
import Button from 'components/general/button';
import SignUpModal from 'components/auth/register/SignUpModal';
import PersonOutlineOutlinedIcon from '@material-ui/icons/PersonOutlineOutlined';
import MyAccountDropdown from 'components/layout/header/myAccountDropdown/MyAccountDropdown';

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
`;
const MenuItem = styled.li`
  padding: 0 5px;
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

const Header = ({ isAuthenticated, onLogout, className }) => {
  const [modalVisibility, setModalVisibility] = useState(false);

  const handleSignupClick = () => {
    setModalVisibility(true);
  };

  const handleClose = () => {
    setModalVisibility(false);
  };

  return (
    <ContainerSC>
      <HeaderSC className={className}>
        <div className="header__logo">
          <Link href="/">
            Skippit
          </Link>
        </div>
        <div className="header__menu">
          <MenuUl>
            {
              !isAuthenticated
              && (
                <>
                  <MenuItem>
                    <Link href="/auth/login" passHref>
                      <Button color="inherit" startIcon={<PersonOutlineOutlinedIcon />}>
                        Login
                      </Button>
                    </Link>
                  </MenuItem>
                  <MenuItem>
                    <Button color="inherit" variant="outlined" onClick={handleSignupClick}>
                      Signup
                    </Button>
                  </MenuItem>
                </>
              )
            }
            {
              isAuthenticated
              && (
                <MyAccountDropdown onLogout={onLogout} />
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
  onLogout: PropTypes.func.isRequired,
  className: PropTypes.string,
};
Header.defaultProps = {
  isAuthenticated: false,
  className: '',
};

export default Header;

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import styled from 'styled-components';
import Button from 'components/general/button';
import SignUpModal from 'components/auth/signupmodal/SignUpModal';
import Modal from 'components/layout/modal/Modal';
import PersonOutlineOutlinedIcon from '@material-ui/icons/PersonOutlineOutlined';

const HeaderCont = styled.header`
  padding: 2em;
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  background-color: ${(props) => props.theme.palette.primary.main};
  color: #fff;

  ${(props) => props.theme.breakpoints.desktop`
    height: 50px;
    flex-flow: row nowrap;
    justify-content: space-between;
  `}

  ${(props) => props.theme.breakpoints.xldesktop`
    padding:10px 25px;
  `}

  .header {
    &__menu { 
      margin-left: auto;
    }

    &__logo {
      font-size: 1.5em;
    }
  }
`;

const MenuUl = styled.ul`
  display: flex;
`;

const MenuItem = styled.li`
  padding: 0 5px;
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
    <HeaderCont className={className}>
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
            <MenuItem>
              <Button
                type="button"
                onClick={onLogout}
              >
                Logout
              </Button>
            </MenuItem>
          )
        }
        </MenuUl>
      </div>
      <Modal visible={modalVisibility} handleClose={handleClose}>
        <SignUpModal handleClose={handleClose} />
      </Modal>
    </HeaderCont>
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

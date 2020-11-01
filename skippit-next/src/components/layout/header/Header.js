import React from 'react';
import PropTypes from 'prop-types';
import { mediaQueries } from 'utils';
import Link from 'next/link';
import MuiAppBar from '@material-ui/core/AppBar';
import styled from 'styled-components';
import Button from 'components/general/button/Button';

const HeaderCont = styled.header`
  ${({ theme }) => `
    padding: 2em;
    display: flex;
    flex-direction: row;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    background-color: ${theme.palette.primary.main};
    color: #fff;

    ${mediaQueries.desktop`
      height: 50px;
      flex-flow: row nowrap;
      justify-content: space-between;
    `}

    ${mediaQueries.xldesktop`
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
  `}
`;

const MenuUl = styled.ul`
  display: flex;
`;

const MenuItem = styled.li`
  padding: 0 5px;
  .active {
    border-bottom: 2px solid #1e90ff;
  }
  a {
    :hover {
      border-bottom: 2px solid #1e90ff;
    }
  }
`;

const Header = ({ isAuthenticated, onLogout }) => (
  <HeaderCont className="header">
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
            <MenuItem>
              <Link href="/auth/login" passHref>
                <Button color="inherit">
                  Login
                </Button>
              </Link>
            </MenuItem>
          )
        }
        {
          isAuthenticated
          && (
            <MenuItem>
              <button
                type="button"
                onClick={onLogout}
              >
                Logout
              </button>
            </MenuItem>
          )
        }
      </MenuUl>
      <MuiAppBar />
    </div>
  </HeaderCont>
);

Header.propTypes = {
  isAuthenticated: PropTypes.bool,
  onLogout: PropTypes.func.isRequired,
};
Header.defaultProps = {
  isAuthenticated: false,
};

export default Header;

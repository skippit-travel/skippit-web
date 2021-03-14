import React from 'react';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import MenuIcon from '@material-ui/icons/Menu';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import EventAvailableIcon from '@material-ui/icons/EventAvailable';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import SettingsIcon from '@material-ui/icons/Settings';
import styled from 'styled-components';
import Link from 'next/link';

const MyAccountDropdownButton = styled.button`
  background-color: #fff;
  border: 1px solid #DDDDDD;
  border-radius: 21px;
  cursor: pointer;
  display: flex;
  padding: 5px 10px;
  outline: none;
`;

const MenuLink = styled.a`
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MenuSC = styled(Menu)`
  & .MuiPopover-paper {
    margin-top: 5px;
  }
  & .MuiMenuItem-gutters {
    padding: 0.5em 0.7em;
    & svg {
      margin-right: 5px;
    }
  }
`;

const LogoutButton = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MyAccountDropdown = ({ onLogout }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <MyAccountDropdownButton aria-controls="my-account-dropdown" aria-haspopup="true" onClick={handleClick}>
        <MenuIcon />
        <AccountCircleIcon />
      </MyAccountDropdownButton>
      <MenuSC
        id="my-account-dropdown"
        getContentAnchorEl={null}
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
      >
        <MenuItem onClick={handleClose}>
          <Link href="/business/profile/listing/availability" style={{ textDecoration: 'none' }} passhref>
            <MenuLink>
              <EventAvailableIcon />
              Availability
            </MenuLink>
          </Link>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Link href="/settings" style={{ textDecoration: 'none' }}>
            <MenuLink>
              <SettingsIcon />
              Settings
            </MenuLink>
          </Link>
        </MenuItem>
        <MenuItem>
          <LogoutButton role="button" tabIndex={0} onClick={onLogout}>
            <ExitToAppIcon />
            Logout
          </LogoutButton>
        </MenuItem>
      </MenuSC>
    </>
  );
};

export default MyAccountDropdown;

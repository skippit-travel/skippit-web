import PropTypes from 'prop-types';
import { useState } from 'react';
import ROUTES from 'utils/vars/routes';
import Permission, { PermissionShape } from 'auth/Permission';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import Link from 'components/general/link/Link';
import {
  ListAltIcon,
  SettingsIcon,
  ExitToAppIcon,
  DashboardIcon,
  AccountCircleIcon
} from 'components/general/icons';
import styled from 'styled-components';

const TriggerSC = styled.button`
  background-color: #fff;
  border: 1px solid #DDDDDD;
  border-radius: 21px;
  cursor: pointer;
  display: flex;
  padding: 5px 10px;
  outline: 0;
`;
const MenuSC = styled(Menu)`
  & .MuiPopover-paper {
    margin-top: 5px;
  }
  & .MuiMenuItem-gutters {
    padding: 0;
  }
`;
const MenuLinkSC = styled(Link)`
  width: 100%;
  padding: 0.5em 0.7em;
  display: flex;
  align-items: center;
  text-decoration: none;
  svg {
    margin-right: 5px;
  }
`;
const LogoutButtonSC = styled.button`
  width: 100%;
  padding: 0.5em 0.7em;
  display: flex;
  align-items: center;
  font-size: 1rem;
  cursor: pointer;
  svg {
    margin-right: 5px;
  }
`;

const UserMenuDropdown = ({ authorities, onLogout, t }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <TriggerSC aria-controls="my-account-dropdown" aria-haspopup="true" onClick={handleClick}>
        <MenuIcon />
        <AccountCircleIcon />
      </TriggerSC>
      <MenuSC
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
        disableScrollLock
      >
        {
          authorities.includes(Permission.BUSINESS) && (
            <MenuItem onClick={handleClose}>
              <MenuLinkSC href={ROUTES.DASHBOARD}>
                <DashboardIcon />
                {t('header.user.menu.dashboard')}
              </MenuLinkSC>
            </MenuItem>
          )
        }
        {
          authorities.includes(Permission.BUSINESS) && (
            <MenuItem onClick={handleClose}>
              <MenuLinkSC href={ROUTES.LISTINGS}>
                <ListAltIcon />
                {t('header.user.menu.listings')}
              </MenuLinkSC>
            </MenuItem>
          )
        }
        <MenuItem onClick={handleClose}>
          <MenuLinkSC href={ROUTES.BOOKINGS}>
            <SettingsIcon />
            {t('header.user.menu.bookings')}
          </MenuLinkSC>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <MenuLinkSC href={ROUTES.SETTINGS}>
            <SettingsIcon />
            {t('header.user.menu.settings')}
          </MenuLinkSC>
        </MenuItem>
        <MenuItem>
          <LogoutButtonSC type="button" tabIndex={0} onClick={onLogout}>
            <ExitToAppIcon />
            {t('header.user.menu.logout')}
          </LogoutButtonSC>
        </MenuItem>
      </MenuSC>
    </>
  );
};

UserMenuDropdown.propTypes = {
  authorities: PropTypes.arrayOf(PermissionShape),
  onLogout: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

UserMenuDropdown.defaultProps = {
  authorities: [],
};

export default UserMenuDropdown;

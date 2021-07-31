import PropTypes from 'prop-types';
import { useState } from 'react';
import ROUTES from 'utils/vars/routes';
import Permission, { PermissionShape } from 'auth/Permission';
import MenuIcon from '@material-ui/icons/Menu';
import AccountBoxIcon from '@material-ui/icons/AccountBox';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import SettingsIcon from '@material-ui/icons/Settings';
import Link from 'components/general/link/Link';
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
    padding: 0.5em 0.7em;
    & svg {
      margin-right: 5px;
    }
  }
`;
const MenuLinkSC = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  svg {
    margin-right: 5px;
  }
`;
const LogoutButtonSC = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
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
              <MenuLinkSC href={ROUTES.MY_DASHBOARD}>
                <AccountBoxIcon />
                {t('header.user.menu.account')}
              </MenuLinkSC>
            </MenuItem>
          )
        }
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

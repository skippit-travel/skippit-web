import PropTypes from 'prop-types';
import { useState } from 'react';
import Button from 'components/general/button';
import { Menu } from 'components/general/menu';
import { KeyboardArrowDownIcon } from 'components/general/icons';

const ButtonMenu = ({
  startIcon,
  endIcon = <KeyboardArrowDownIcon/>,
  buttonChildren,
  buttonSx,
  menuSx,
  children
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  return (
    <>
      <Button
        color="primary"
        startIcon={startIcon}
        endIcon={endIcon}
        variant="contained"
        onClick={e => setAnchorEl(e.currentTarget)}
        sx={buttonSx}
      >
        {buttonChildren}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        sx={menuSx}
      >
        {children}
      </Menu>
    </>
  );
};

ButtonMenu.propTypes = {
  startIcon: PropTypes.node,
  endIcon: PropTypes.node,
  buttonChildren: PropTypes.oneOfType([PropTypes.node, PropTypes.string]).isRequired,
  buttonSx: PropTypes.object,
  menuSx: PropTypes.object,
  children: PropTypes.node.isRequired,
};

export default ButtonMenu;
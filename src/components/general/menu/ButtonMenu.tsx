import Button from 'components/general/button';
import { Menu } from 'components/general/menu';
import { useState, MouseEvent, ReactNode } from 'react';
import { KeyboardArrowDownIcon } from 'components/general/icons';

type Props = {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  buttonChildren: ReactNode;
  buttonSx?: any;
  menuSx?: any;
  children: ReactNode;
};

const ButtonMenu = ({
  startIcon,
  endIcon = <KeyboardArrowDownIcon/>,
  buttonChildren,
  buttonSx,
  menuSx,
  children
}: Props) => {
  const [anchorEl, setAnchorEl] = useState<Element>();
  return (
    <>
      <Button
        color="primary"
        startIcon={startIcon}
        endIcon={endIcon}
        variant="contained"
        onClick={(e: MouseEvent<HTMLButtonElement>) => setAnchorEl(e.currentTarget)}
        sx={buttonSx}
      >
        {buttonChildren}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(undefined)}
        sx={menuSx}
      >
        {children}
      </Menu>
    </>
  );
};

export default ButtonMenu;

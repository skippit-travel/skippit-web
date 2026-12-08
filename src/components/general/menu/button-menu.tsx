import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import type { SxProps, Theme } from '@mui/material/styles';
import { useState, MouseEvent, ReactNode } from 'react';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

type Props = {
  endIcon?: ReactNode;
  buttonChildren: ReactNode;
  buttonSx?: SxProps<Theme>;
  menuSx?: SxProps<Theme>;
  children: ReactNode;
};

const ButtonMenu = ({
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

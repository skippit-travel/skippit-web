import { ReactNode, useState } from 'react';
import Menu from '@mui/material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import styles from 'components/general/list/list-item-menu.module.scss';

type Props = {
  children: ReactNode;
  className?: string;
};

const ListItemMenu = ({ children, className = '' }: Props) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const close = () => setAnchorEl(null);
  return (
    <div className={`${styles.container} ${className}`}>
      <button type="button" onClick={event => setAnchorEl(event.currentTarget)} className={styles.trigger}>
        <MoreVertIcon />
        Menu
      </button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={close}
        onClick={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        disableScrollLock
      >
        {children}
      </Menu>
    </div>
  );
};

export default ListItemMenu;

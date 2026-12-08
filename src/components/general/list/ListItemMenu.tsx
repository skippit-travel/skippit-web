import { ReactNode } from 'react';
import useOpenState from 'hooks/general/useOpenState';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDownMenu from 'components/general/menu/DropDownMenu';
import styles from 'components/general/list/ListItemMenu.module.scss';

type Props = {
  children: ReactNode;
  className?: string;
};

const ListItemMenu = ({ children, className = '' }: Props) => {
  const { elementRef, isOpen, setOpen } = useOpenState(false);
  return (
    <div ref={elementRef} className={`${styles.container} ${className}`}>
      <button type="button" onClick={() => setOpen(state => !state)} className={styles.trigger}>
        <MoreVertIcon />
        Menu
      </button>
      <DropDownMenu isOpen={isOpen} className={styles.menu}>
        {children}
      </DropDownMenu>
    </div>
  );
};

export default ListItemMenu;

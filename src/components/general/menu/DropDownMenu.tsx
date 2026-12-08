import { ReactNode } from 'react';
import styles from 'components/general/menu/DropDownMenu.module.scss';

type Props = {
  isOpen: boolean;
  children: ReactNode;
  className?: string;
};

const DropDownMenu = ({ isOpen, children, className = '' }: Props) => (
  <div className={`${styles.container} ${isOpen ? styles.isOpen : ''} ${className}`}>
    <ul className={styles.menu}>{children}</ul>
  </div>
);

export default DropDownMenu;

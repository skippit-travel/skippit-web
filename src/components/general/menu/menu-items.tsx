import { ElementType, ReactNode } from 'react';
import Link from 'components/general/link/Link';
import styles from 'components/general/menu/menu-items.module.css';

//
// Button
//

type MenuItemProps = {
  icon?: ElementType;
  onClick: () => void;
  children: ReactNode;
  className?: string;
};

const MenuItemButton = ({ icon: Icon, onClick, children, className = '' }: MenuItemProps) => (
  <li className={`${styles.item} ${className}`}>
    {Icon && <Icon className={styles.menuIcon} />}
    <button type="button" onClick={onClick} className={styles.button}>
      {children}
    </button>
  </li>
);

//
// NextLink
//

type MenuItemLinkProps = {
  icon?: ElementType;
  href: string;
  children: ReactNode;
  className?: string;
};

const MenuItemLink = ({ icon: Icon, href, children, className = '' }: MenuItemLinkProps) => (
  <li className={`${styles.item} ${className}`}>
    {Icon && <Icon className={styles.menuIcon} />}
    <Link href={href}>{children}</Link>
  </li>
);

export { MenuItemButton, MenuItemLink };

import { ReactNode } from 'react';
import styles from 'components/general/list/list-item.module.scss';

type Props = {
  hasMenu?: boolean;
  children: ReactNode;
};

const ListItem = ({ hasMenu = false, children }: Props) => (
  <li className={`${styles.container} ${hasMenu ? styles.hasMenu : ''}`}>{children}</li>
);

export default ListItem;

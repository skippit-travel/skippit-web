import { ReactNode } from 'react';
import styles from 'components/general/list/list-header.module.scss';

type Props = {
  hasMenu?: boolean;
  children: ReactNode;
};

const ListHeader = ({ hasMenu = false, children }: Props) => (
  <li>
    <div className={`${styles.container} ${hasMenu ? styles.hasMenu : ''}`}>{children}</div>
  </li>
);

export default ListHeader;

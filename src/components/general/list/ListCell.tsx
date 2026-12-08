import { ReactNode } from 'react';
import styles from 'components/general/list/ListCell.module.scss';

type Props = {
  children: ReactNode;
};

const ListCell = ({ children }: Props) => <span className={styles.container}>{children}</span>;

export default ListCell;

import { ReactNode } from 'react';
import Link from 'next/link';
import styles from 'components/general/list/list-item-link.module.scss';

type Props = {
  href?: string;
  children: ReactNode;
};

const ListItemLink = ({ href, children }: Props) => (
  <>
    {href && (
      <Link href={href} className={styles.container}>
        {children}
      </Link>
    )}
    {!href && <div>{children}</div>}
  </>
);

export default ListItemLink;

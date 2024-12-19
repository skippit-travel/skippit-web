import { ReactNode } from 'react';
import Link from 'components/general/link/Link';
import styles from 'components/general/list/ListItemLink.module.css';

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

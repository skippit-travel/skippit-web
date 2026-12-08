import Link from 'next/link';
import { ReactNode } from 'react';
import styles from 'components/general/Card.module.scss';

type Props = {
  href?: string | object;
  children: ReactNode;
  className?: string;
};

const Card = ({ href, children, className = '' }: Props) => {
  if (href) return (
    <Link href={href} className={`${styles.card} ${styles.link} ${className}`}>
      {children}
    </Link>
  )
  return (
    <div className={`${styles.card} ${className}`}>
      {children}
    </div>
  );
};

export default Card;

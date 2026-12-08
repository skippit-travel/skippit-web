import { ReactNode } from 'react';
import styles from 'components/business/listing/ListingSection.module.scss';

type Props = {
  children: ReactNode;
  className?: string;
};

const ListingSection = ({ children, className = '' }: Props) => (
  <section className={`${styles.section} ${className}`}>
    {children}
  </section>
);

export default ListingSection;

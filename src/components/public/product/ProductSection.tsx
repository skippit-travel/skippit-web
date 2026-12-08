import { ReactNode } from 'react';
import Typography from 'components/general/typography/Typography';
import styles from 'components/public/product/ProductSection.module.scss';

type Props = {
  title?: string;
  className?: string;
  children: ReactNode;
};

const ProductSection = ({ title, children, className }: Props) => (
  <div className={`${styles.section} ${className}`}>
    { !!title && <Typography variant="h3" className={styles.title}>{title}</Typography> }
    { children }
  </div>
);

export default ProductSection;

import { ReactNode } from 'react';
import styles from 'components/public/product/product-main.module.scss';

type Props = {
  className?: string,
  children: ReactNode
};

const ProductMain = ({ className, children }: Props) => (
  <div className={`${styles.main} ${className}`}>
    { children }
  </div>
);

export default ProductMain;

import { ReactNode } from 'react';
import styles from 'components/public/product/ProductContainer.module.scss';

type Props = {
  className?: string;
  children: ReactNode
};

const ProductContainer = ({ className, children }: Props) => (
  <div className={`${styles.container} ${className}`}>
    { children }
  </div>
);

export default ProductContainer;

import { ReactNode } from 'react';
import styles from 'components/public/product/product-aside.module.scss';

type Props = {
  className?: string,
  children: ReactNode
};

const ProductAside = ({ className, children }: Props) => (
  <aside className={`${styles.aside} ${className}`}>
    { children }
  </aside>
);

export default ProductAside;

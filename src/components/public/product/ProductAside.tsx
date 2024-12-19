import { ReactNode } from 'react';
import styles from 'components/public/product/ProductAside.module.scss';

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

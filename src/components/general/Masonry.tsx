import { ReactNode } from 'react';
import styles from 'components/general/Masonry.module.scss';

type Props = {
  columns?: number;
  forceHeight?: boolean;
  children: ReactNode[];
};

const Masonry = ({ columns = 3, forceHeight = false, children }: Props) => {
  const columnItems: ReactNode[][] = Array.from({ length: columns }, () => []);
  children.forEach((child, i) =>
    columnItems[i % columns].push(
      <div key={i} className={`${styles.item} ${forceHeight ? styles.forceHeight : ''}`}>
        {child}
      </div>
    )
  );

  return (
    <div className={styles.container}>
      {columnItems.map((items, i) => (
        <div key={i} className={styles.column}>
          {items}
        </div>
      ))}
    </div>
  );
};

export default Masonry;

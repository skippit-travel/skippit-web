import { ReactNode } from 'react';
import styles from 'components/general/Masonry.module.css';

type Props = {
  columns?: number;
  forceHeight?: boolean;
  children: ReactNode[];
};

const Masonry = ({ columns = 3, forceHeight = false, children }: Props) => {
  const columnWrapper: any = {};
  const result = [];

  // create columns
  for (let i = 0; i < columns; i += 1) {
    columnWrapper[`column${i}`] = [];
  }

  // divide children into columns
  for (let i = 0; i < children.length; i += 1) {
    const columnIndex = i % columns;
    columnWrapper[`column${columnIndex}`].push(
      <div key={i} className={`${styles.item} ${forceHeight ? styles.forceHeight : ''}`}>
        {children[i]}
      </div>
    );
  }

  // wrap children in each column with a div
  for (let i = 0; i < columns; i += 1) {
    result.push(
      <div key={i} className={styles.column}>
        {columnWrapper[`column${i}`]}
      </div>
    );
  }

  return <div className={styles.container}>{result}</div>;
};

export default Masonry;

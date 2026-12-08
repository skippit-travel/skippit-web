import { ReactNode } from 'react';
import Pagination from 'components/general/search/pagination';
import styles from 'components/general/search/results-grid.module.scss';

type Props = {
  hasMore: boolean;
  loadMore?: () => void;
  children: ReactNode;
};

const ResultsGrid = ({ hasMore, loadMore, children }: Props) => (
  <div className={styles.container}>
    <section className={styles.grid}>
      {children}
    </section>
    {
      hasMore && loadMore && <Pagination loadMore={loadMore} />
    }
  </div>
);

export default ResultsGrid;

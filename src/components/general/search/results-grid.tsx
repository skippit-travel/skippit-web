import { ReactNode } from 'react';
import Pagination from 'components/general/search/pagination';

type Props = {
  hasMore: boolean;
  loadMore?: () => void;
  children: ReactNode;
};

const ResultsGrid = ({ hasMore, loadMore, children }: Props) => (
  <div>
    <section className="grid gap-x-6 gap-y-10 sm:grid-cols-2">{children}</section>
    {hasMore && loadMore && <Pagination loadMore={loadMore} />}
  </div>
);

export default ResultsGrid;

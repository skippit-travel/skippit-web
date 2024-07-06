import PropTypes from 'prop-types';
import Pagination from 'components/general/search/Pagination';
import styles from 'components/general/search/ResultsGrid.module.scss';

const ResultsGrid = ({ hasMore, loadMore, children }) => (
  <div className={styles.container}>
    <section className={styles.grid}>
      {children}
    </section>
    {
      hasMore && <Pagination loadMore={loadMore} />
    }
  </div>
);

ResultsGrid.propTypes = {
  hasMore: PropTypes.bool,
  loadMore: PropTypes.func,
  children: PropTypes.node.isRequired
};

export default ResultsGrid;

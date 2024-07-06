import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button/Button';
import styles from 'components/general/search/Pagination.module.css';

const Pagination = ({ label, loadMore }) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Button
        color="primary"
        variant="contained"
        onClick={loadMore}
      >
        { label ?? t('Pagination.more')}
      </Button>
    </div>
  );
}

Pagination.propTypes = {
  label: PropTypes.string,
  loadMore: PropTypes.func.isRequired,
};

export default Pagination;

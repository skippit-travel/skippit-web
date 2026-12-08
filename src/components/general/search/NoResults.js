import PropTypes from 'prop-types';
import styles from 'components/general/search/NoResults.module.scss';

const NoResults = ({ label }) => (
  <div className={styles.container}>
    <span className={styles.text}>
      {label}
    </span>
  </div>
);

NoResults.propTypes = {
  label: PropTypes.string.isRequired
};

export default NoResults;

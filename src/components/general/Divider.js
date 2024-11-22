import PropTypes from 'prop-types';
import styles from 'components/general/Divider.module.css';

const Divider = ({ className }) => <div className={`${styles.divider} ${className}`} />;

Divider.propTypes = {
  className: PropTypes.string,
};

export default Divider;

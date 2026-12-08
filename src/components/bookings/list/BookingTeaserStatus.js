import PropTypes from 'prop-types';
import styles from 'components/bookings/list/BookingTeaserStatus.module.scss';

const BookingTeaserStatus = ({ status, isMarginLeft = false, children }) => (
  <span className={`${styles.status} ${styles[status]} ${isMarginLeft ? styles.isMarginLeft : ''}`}>
    {children}
  </span>
);

BookingTeaserStatus.propTypes = {
  status: PropTypes.string,
  isMarginLeft: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

export default BookingTeaserStatus;

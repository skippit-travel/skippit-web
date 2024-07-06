import PropTypes from 'prop-types';
import styles from 'components/bookings/list/BookingTeaserColumn.module.scss';

const BookingTeaserColumn = ({ area, children }) => (
  <span className={`${styles.column} ${styles[area]}`}>
    {children}
  </span>
);

BookingTeaserColumn.propTypes = {
  area: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default BookingTeaserColumn;

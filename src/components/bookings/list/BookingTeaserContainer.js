import PropTypes from 'prop-types';
import styles from 'components/bookings/list/BookingTeaserContainer.module.scss';

const BookingTeaserContainer = ({ children }) => (
  <div className={styles.container}>
    {children}
  </div>
);

BookingTeaserContainer.propTypes = {
  children: PropTypes.node.isRequired,
};

export default BookingTeaserContainer;

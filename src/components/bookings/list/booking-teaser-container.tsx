import type { ReactNode } from 'react';
import styles from 'components/bookings/list/booking-teaser-container.module.scss';

const BookingTeaserContainer = ({ children }: { children: ReactNode }) => (
  <div className={styles.container}>
    {children}
  </div>
);


export default BookingTeaserContainer;

import type { ReactNode } from 'react';
import styles from 'components/bookings/list/booking-teaser-status.module.scss';

type Props = { status: string; isMarginLeft?: boolean; children: ReactNode };

const BookingTeaserStatus = ({ status, isMarginLeft = false, children }: Props) => (
  <span className={`${styles.status} ${styles[status]} ${isMarginLeft ? styles.isMarginLeft : ''}`}>
    {children}
  </span>
);


export default BookingTeaserStatus;

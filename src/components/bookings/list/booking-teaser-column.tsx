import type { ReactNode } from 'react';
import styles from 'components/bookings/list/booking-teaser-column.module.scss';

type Props = { area: string; children: ReactNode };

const BookingTeaserColumn = ({ area, children }: Props) => (
  <span className={`${styles.column} ${styles[area]}`}>
    {children}
  </span>
);


export default BookingTeaserColumn;

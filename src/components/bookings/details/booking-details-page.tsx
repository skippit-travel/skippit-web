import { useIdToken } from 'auth/auth-store';
import type BookingDef from 'utils/shapes/booking-def';
import useSWR from 'swr';
import { useParams } from 'next/navigation';
import { transformBooking } from 'utils/transform/booking/transform-booking';
import BookingDetailsSide from 'components/bookings/details/booking-details-side';
import BookingDetailsContent from 'components/bookings/details/booking-details-content';
import styles from 'components/bookings/details/booking-details-page.module.scss';

type Props = { path: (id: string) => string };

const BookingDetailsPage = ({ path }: Props) => {
  const params = useParams();
  const { id: me } = useIdToken();
  const { data } = useSWR<BookingDef>(typeof params?.id === 'string' ? path(params.id) : null);
  const booking = data && transformBooking(data);

  if (!booking) return null;
  const productUser = 'user' in booking.product ? booking.product.user : undefined;
  const detailsUser =
    me === productUser?.id
      ? { name: booking.user.name ?? '', photo: booking.user.photo, isClient: true }
      : { name: booking.product.name, photo: productUser?.photo, isClient: false };

  return (
    <div className={styles.container}>
      <aside>
        <BookingDetailsSide product={booking.product} booking={booking} />
      </aside>
      <div className={styles.content}>
        <BookingDetailsContent
          user={detailsUser}
          conversationId={booking.conversation?.id}
          bookingDate={booking.from}
          isHighSeason={booking.isHighSeason}
          cancellation={booking.cancellation}
        />
      </div>
    </div>
  );
};


export default BookingDetailsPage;

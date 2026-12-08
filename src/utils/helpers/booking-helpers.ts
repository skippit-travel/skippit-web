import BookingStatus from 'utils/vars/bookings/BookingStatus';
import PaymentStatus from 'utils/vars/bookings/PaymentStatus';

export function getClassForBookingStatus(status: string) {
  if (BookingStatus.APPROVAL_PENDING === status) return 'warning';
  if (BookingStatus.APPROVED === status) return 'success';
  if (BookingStatus.REJECTED === status || BookingStatus.CANCELED === status) return 'error';
  return 'primary';
}

export function getClassForPaymentStatus(status: string) {
  if (PaymentStatus.PAYMENT_PENDING === status) return 'warning';
  if (PaymentStatus.PAYMENT_CONFIRMED === status) return 'success';
  return 'primary';
}

export function getBookEnabled(hasOffer: boolean, isOwner?: boolean) {
  if (isOwner) {
    return false;
  }
  return hasOffer;
}

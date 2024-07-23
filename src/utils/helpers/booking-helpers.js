import BookingStatus from 'utils/vars/bookings/BookingStatus';
import PaymentStatus from 'utils/vars/bookings/PaymentStatus';

export function getClassForBookingStatus(status) {
  if (BookingStatus.APPROVAL_PENDING === status) return 'warning';
  if (BookingStatus.APPROVED === status) return 'success';
  if (BookingStatus.REJECTED === status || BookingStatus.CANCELED === status) return 'error';
  return 'primary';
}

export function getClassForPaymentStatus(status) {
  if (PaymentStatus.PAYMENT_PENDING === status) return 'warning';
  if (PaymentStatus.PAYMENT_CONFIRMED === status) return 'success';
  return 'primary';
}

export function getBookEnabled(hasOffer, isOwner) {
  if (isOwner) {
    return false;
  }
  return hasOffer;
}

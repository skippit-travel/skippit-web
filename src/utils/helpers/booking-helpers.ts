import type * as Api from 'utils/shapes/api-types';
import BookingStatus from 'utils/vars/bookings/booking-status';
import PaymentStatus from 'utils/vars/bookings/payment-status';
import { parseDateOnly } from 'utils/date';
import type { FormatDate } from 'i18n/use-i18n';

type BookingApproval = { bookStatus: string; requireApproval?: boolean };

export function awaitsApproval(booking: BookingApproval) {
  return booking.bookStatus === BookingStatus.APPROVAL_PENDING && booking.requireApproval !== false;
}

export function isUnpaidInstant(booking: BookingApproval) {
  return booking.bookStatus === BookingStatus.APPROVAL_PENDING && booking.requireApproval === false;
}

export function getClassForBookingStatus(status: string) {
  if (BookingStatus.APPROVAL_PENDING === status) return 'warning';
  if (BookingStatus.APPROVED === status) return 'success';
  if (BookingStatus.REJECTED === status || BookingStatus.CANCELED === status) return 'error';
  return 'primary';
}

export function getClassForPaymentStatus(status: string) {
  if (PaymentStatus.PAYMENT_PENDING === status) return 'warning';
  if (PaymentStatus.PAYMENT_CONFIRMED === status) return 'success';
  if (PaymentStatus.PAYMENT_FAILED === status) return 'error';
  return 'primary';
}

export function getBookEnabled(hasOffer: boolean, isOwner?: boolean) {
  if (isOwner) {
    return false;
  }
  return hasOffer;
}

export function exceedsCapacity(guests: number | '', maxGuests?: number) {
  return !!maxGuests && Number(guests) > maxGuests;
}

export function formatStayDay(formatDate: FormatDate, date: string, time?: string) {
  const day = parseDateOnly(date);
  if (!time) return formatDate(day, 'EEE, d MMM yyyy');
  const [hours, minutes] = time.split(':').map(Number);
  day.setHours(hours, minutes);
  return formatDate(day, 'EEE, d MMM yyyy, HH:mm');
}

export const paysForTrip = (booking: { paymentTotal?: number; offer: { total: number } }) =>
  booking.paymentTotal !== undefined && booking.paymentTotal !== booking.offer.total;

export const allows = (booking: { actions?: Api.BookingAction[] }, action: Api.BookingAction) => !!booking.actions?.includes(action);

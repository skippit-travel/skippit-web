import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { format, parseDateOnly } from 'utils/date';
import type AdminBookingDef from 'utils/shapes/cms/admin-booking-def';
import { awaitsApproval, isUnpaidInstant } from 'utils/helpers/booking-helpers';
import BookingStatus from 'utils/vars/bookings/booking-status';
import PaymentStatus from 'utils/vars/bookings/payment-status';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingBadges from 'components/bookings/booking-badges';
import RefundStatus from 'components/bookings/refund-status';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import { primaryButtonClass, secondaryButtonClass, smallButtonClass } from 'components/general/button/button-class';

type Props = {
  bookings: AdminBookingDef[];
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onBookAtNausys: (id: number) => void;
};

const OPTION = 'OPTION';
const RESERVATION = 'RESERVATION';

const isStranded = ({ bookStatus, nausysReservation }: Pick<AdminBookingDef, 'bookStatus' | 'nausysReservation'>) =>
  nausysReservation?.status === RESERVATION && bookStatus !== BookingStatus.APPROVED;

const NausysStatus = ({ booking: { bookStatus, nausysReservation } }: { booking: AdminBookingDef }) => {
  const { t } = useI18n();
  const { id, status, optionTill } = nausysReservation ?? {};
  if (isStranded({ bookStatus, nausysReservation })) return <span className="max-w-40 text-sm whitespace-normal text-danger">{t('admin.bookings.nausys.stranded', { id })}</span>;
  if (status === RESERVATION) return <span className="text-sm text-muted">{t('admin.bookings.nausys.reservation', { id })}</span>;
  if (status === OPTION) return <span className="max-w-40 text-sm whitespace-normal text-muted">{t('admin.bookings.nausys.option', { id, until: optionTill })}</span>;
  if (bookStatus === BookingStatus.APPROVED) return <span className="text-sm text-danger">{t('admin.bookings.nausys.none')}</span>;
  return null;
};

const BookingsTable = ({ bookings, onApprove, onReject, onBookAtNausys }: Props) => {
  const { t } = useI18n();
  const [pendingOnly, setPendingOnly] = useState(true);
  const payment = (booking: AdminBookingDef) => t(booking.cardAuthorized ? 'admin.bookings.payment.authorized' : booking.paymentStatus);
  const isOver = (booking: AdminBookingDef) => parseDateOnly(booking.to) < new Date();
  const isPaid = ({ bookStatus, paymentStatus }: AdminBookingDef) => bookStatus === BookingStatus.APPROVED && paymentStatus === PaymentStatus.PAYMENT_CONFIRMED;
  const canBookAtNausys = (booking: AdminBookingDef) =>
    isPaid(booking) && !isOver(booking) && booking.booksAtNausys && !!booking.nausysReservation && booking.nausysReservation.status !== RESERVATION;
  const needsYachtFixed = (booking: AdminBookingDef) => canBookAtNausys(booking) || (!isOver(booking) && isStranded(booking));
  const rows = pendingOnly ? bookings.filter(booking => awaitsApproval(booking) || needsYachtFixed(booking)) : bookings;

  const column = createColumns<AdminBookingDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor(row => `${row.customerName} ${row.customerEmail ?? ''}`, {
      id: 'customer',
      header: t('admin.bookings.customer'),
      cell: ({ row }) => (
        <>
          <span className="block font-semibold text-ink">{row.original.customerName}</span>
          <span className="block text-sm text-muted">{row.original.customerEmail}</span>
          {row.original.message && <span className="mt-1 block max-w-60 text-sm wrap-anywhere whitespace-pre-line text-body">“{row.original.message}”</span>}
        </>
      ),
    }),
    column.accessor(row => [row.productName, row.marina, row.charterCompany?.name].filter(Boolean).join(' '), {
      id: 'product',
      header: t('admin.bookings.product'),
      cell: ({ row: { original: { productName, marina, charterCompany, companionId, companionStatus } } }) => (
        <>
          <span className="block">{[productName, marina].filter(Boolean).join(', ')}</span>
          {companionId && companionStatus && (
            <span className="block text-sm whitespace-normal text-muted">{t('admin.bookings.companion', { id: companionId, status: t(companionStatus) })}</span>
          )}
          {charterCompany && (
            <span className="block text-sm text-muted">
              <span className="block">{charterCompany.name}</span>
              {charterCompany.phone && <a href={`tel:${charterCompany.phone}`} className="block">{charterCompany.phone}</a>}
              {charterCompany.email && <a href={`mailto:${charterCompany.email}`} className="block wrap-anywhere">{charterCompany.email}</a>}
            </span>
          )}
        </>
      ),
    }),
    column.accessor('from', {
      header: t('admin.bookings.dates'),
      cell: ({ row: { original } }) => (
        <>
          <span className="block whitespace-nowrap">
            {`${format(parseDateOnly(original.from), 'd MMM')} – ${format(parseDateOnly(original.to), 'd MMM yyyy')}`}
          </span>
          <span className="block text-sm text-muted">{t('BusinessBookingTeaser.guests', { smart_count: original.guests ?? 0 })}</span>
        </>
      ),
    }),
    column.accessor('total', {
      header: t('admin.bookings.total'),
      cell: ({ row }) => formatCurrency((row.original.total ?? 0) / 100),
    }),
    column.accessor(row => (isUnpaidInstant(row) ? payment(row) : `${t(row.bookStatus)} ${payment(row)}`), {
      id: 'status',
      header: t('admin.field.status'),
      cell: ({ row: { original } }) => (
        <span className="flex flex-col items-start gap-1 whitespace-nowrap">
          <BookingBadges bookStatus={original.bookStatus} requireApproval={original.requireApproval} />
          <span className="text-sm text-muted">{payment(original)}</span>
          <RefundStatus refundAmount={original.refundAmount} refundedAt={original.refundedAt} />
          {original.nausysReservation && <NausysStatus booking={original} />}
        </span>
      ),
    }),
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('admin.bookings.actions')}</span>,
      cell: ({ row: { original } }) => (
        <div className="flex justify-end gap-2">
          {awaitsApproval(original) && (
            <>
              <button type="button" onClick={() => onApprove(original.id)} className={smallButtonClass}>{t('admin.bookings.approve')}</button>
              <button type="button" onClick={() => onReject(original.id)} className={smallButtonClass}>{t('admin.bookings.reject')}</button>
            </>
          )}
          {canBookAtNausys(original) && (
            <button type="button" onClick={() => onBookAtNausys(original.id)} className={smallButtonClass}>{t('admin.bookings.nausys.book')}</button>
          )}
        </div>
      ),
    }),
  ]);

  const filterButton = (label: string, value: boolean) => (
    <button
      type="button"
      aria-pressed={pendingOnly === value}
      onClick={() => setPendingOnly(value)}
      className={pendingOnly === value ? primaryButtonClass : secondaryButtonClass}
    >
      {t(label)}
    </button>
  );

  return (
    <DataTable
      rows={rows}
      columns={columns}
      toolbar={(
        <>
          {filterButton('admin.bookings.filter.pending', true)}
          {filterButton('admin.bookings.filter.all', false)}
        </>
      )}
    />
  );
};

export default BookingsTable;

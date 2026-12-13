import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import type AdminBookingDef from 'utils/shapes/cms/admin-booking-def';
import { awaitsApproval, isUnpaidInstant } from 'utils/helpers/booking-helpers';
import type * as Api from 'utils/shapes/api-types';
import BookingBadges from 'components/bookings/booking-badges';
import RefundStatus from 'components/bookings/refund-status';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import { primaryButtonClass, secondaryButtonClass, smallButtonClass } from 'components/general/button/button-class';

type Props = {
  bookings: AdminBookingDef[];
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onCheckSupplier: (id: number) => void;
  onAcknowledgeCancellation: (id: number) => void;
};

const NEEDS_STAFF: Api.SupplierProgress[] = ['AWAITING_APPROVAL', 'AWAITING_OPERATOR', 'UNCERTAIN', 'CANCELLATION_REQUESTED', 'FAILED'];
const SETTLED: Api.SupplierProgress[] = ['CONFIRMED', 'RELEASED'];

const awaitsAcknowledgement = (booking: AdminBookingDef) =>
  booking.supplierProgress === 'CANCELLATION_REQUESTED' && !booking.supplierCancellationAcknowledgedAt;

const waitsForStaff = (booking: AdminBookingDef) => {
  if (!booking.supplierProgress) return false;
  if (booking.supplierProgress === 'CANCELLATION_REQUESTED') return awaitsAcknowledgement(booking);
  return NEEDS_STAFF.includes(booking.supplierProgress);
};

const SupplierProgress = ({ booking }: { booking: AdminBookingDef }) => {
  const { t, formatDate } = useI18n();
  const { supplierProgress, supplier, supplierTask, supplierDeadline, supplierCheckedAt } = booking;
  if (!supplierProgress) return null;
  const tone = waitsForStaff(booking) ? 'text-danger' : 'text-muted';
  const when = (date: string) => formatDate(new Date(date), 'd MMM yyyy HH:mm');
  return (
    <span className="flex max-w-64 flex-col gap-0.5 text-sm whitespace-normal">
      <span className={`font-semibold ${tone}`}>
        {t(`admin.bookings.supplierProgress.${supplierProgress}`)}
        {supplier?.reference && ` #${supplier.reference}`}
      </span>
      {supplierTask && <span className="text-body">{supplierTask}</span>}
      {supplierDeadline && <span className="text-muted">{t('admin.bookings.supplier.deadline', { date: when(supplierDeadline) })}</span>}
      {supplierCheckedAt && <span className="text-muted">{t('admin.bookings.supplier.checkedAt', { date: when(supplierCheckedAt) })}</span>}
    </span>
  );
};

const BookingsTable = ({ bookings, onApprove, onReject, onCheckSupplier, onAcknowledgeCancellation }: Props) => {
  const { t, formatCurrency, formatDate } = useI18n();
  const [pendingOnly, setPendingOnly] = useState(true);
  const payment = (booking: AdminBookingDef) => t(booking.cardAuthorized ? 'admin.bookings.payment.authorized' : booking.paymentStatus);
  const isOver = (booking: AdminBookingDef) => parseDateOnly(booking.to) < new Date();
  const needsStaff = (booking: AdminBookingDef) => waitsForStaff(booking) && (awaitsAcknowledgement(booking) || !isOver(booking));
  const canCheckSupplier = (booking: AdminBookingDef) => !!booking.supplierProgress && !SETTLED.includes(booking.supplierProgress);
  const rows = pendingOnly ? bookings.filter(booking => awaitsApproval(booking) || needsStaff(booking)) : bookings;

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
    column.accessor(row => [row.productName, row.marina, row.operator?.name].filter(Boolean).join(' '), {
      id: 'product',
      header: t('admin.bookings.product'),
      cell: ({ row: { original: { productName, marina, operator, companionId, companionStatus } } }) => (
        <>
          <span className="block">{[productName, marina].filter(Boolean).join(', ')}</span>
          {companionId && companionStatus && (
            <span className="block text-sm whitespace-normal text-muted">{t('admin.bookings.companion', { id: companionId, status: t(companionStatus) })}</span>
          )}
          {operator && (
            <span className="block text-sm text-muted">
              <span className="block">{operator.name}</span>
              {operator.phone && <a href={`tel:${operator.phone}`} className="block">{operator.phone}</a>}
              {operator.email && <a href={`mailto:${operator.email}`} className="block wrap-anywhere">{operator.email}</a>}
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
            {`${formatDate(parseDateOnly(original.from), 'd MMM')} – ${formatDate(parseDateOnly(original.to), 'd MMM yyyy')}`}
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
          <SupplierProgress booking={original} />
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
          {canCheckSupplier(original) && (
            <button type="button" onClick={() => onCheckSupplier(original.id)} className={smallButtonClass}>{t('admin.bookings.supplier.check')}</button>
          )}
          {awaitsAcknowledgement(original) && (
            <button type="button" onClick={() => onAcknowledgeCancellation(original.id)} className={smallButtonClass}>{t('admin.bookings.supplier.acknowledge')}</button>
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

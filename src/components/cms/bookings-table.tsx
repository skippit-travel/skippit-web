import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { format, parseDateOnly } from 'utils/date';
import type AdminBookingDef from 'utils/shapes/cms/admin-booking-def';
import { awaitsApproval, isUnpaidInstant } from 'utils/helpers/booking-helpers';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingBadges from 'components/bookings/booking-badges';
import RefundStatus from 'components/bookings/refund-status';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import { primaryButtonClass, secondaryButtonClass, smallButtonClass } from 'components/general/button/button-class';

type Props = {
  bookings: AdminBookingDef[];
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
};

const BookingsTable = ({ bookings, onApprove, onReject }: Props) => {
  const { t } = useI18n();
  const [pendingOnly, setPendingOnly] = useState(true);
  const payment = (booking: AdminBookingDef) => t(booking.cardAuthorized ? 'admin.bookings.payment.authorized' : booking.paymentStatus);
  const rows = pendingOnly ? bookings.filter(awaitsApproval) : bookings;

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
        </>
      ),
    }),
    column.accessor('productName', { header: t('admin.bookings.product') }),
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
        </span>
      ),
    }),
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('admin.bookings.actions')}</span>,
      cell: ({ row: { original } }) => awaitsApproval(original) && (
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => onApprove(original.id)} className={smallButtonClass}>{t('admin.bookings.approve')}</button>
          <button type="button" onClick={() => onReject(original.id)} className={smallButtonClass}>{t('admin.bookings.reject')}</button>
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

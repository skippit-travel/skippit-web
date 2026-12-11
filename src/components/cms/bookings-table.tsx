import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { format, parseDateOnly } from 'utils/date';
import type AdminBookingDef from 'utils/shapes/cms/admin-booking-def';
import BookingStatus from 'utils/vars/bookings/booking-status';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import BookingBadges from 'components/bookings/booking-badges';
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
  const isPending = (booking: AdminBookingDef) => booking.bookStatus === BookingStatus.APPROVAL_PENDING;
  const rows = pendingOnly ? bookings.filter(isPending) : bookings;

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
        <span className="whitespace-nowrap">
          {`${format(parseDateOnly(original.from), 'd MMM')} – ${format(parseDateOnly(original.to), 'd MMM yyyy')}`}
        </span>
      ),
    }),
    column.accessor('guests', { header: t('admin.bookings.guests') }),
    column.accessor('total', {
      header: t('admin.bookings.total'),
      cell: ({ row }) => formatCurrency((row.original.total ?? 0) / 100),
    }),
    column.accessor(row => t(row.bookStatus), {
      id: 'bookStatus',
      header: t('admin.field.status'),
      cell: ({ row }) => <BookingBadges bookStatus={row.original.bookStatus} />,
    }),
    column.accessor(row => t(row.cardAuthorized ? 'admin.bookings.payment.authorized' : row.paymentStatus), {
      id: 'payment',
      header: t('admin.bookings.payment'),
    }),
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('admin.bookings.actions')}</span>,
      cell: ({ row: { original } }) => isPending(original) && (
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

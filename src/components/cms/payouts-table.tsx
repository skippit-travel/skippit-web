import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { format, parseDateOnly } from 'utils/date';
import type * as Api from 'utils/shapes/api-types';
import BookingStatus from 'utils/vars/bookings/booking-status';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import DataTable, { createColumns } from 'components/cms/table/data-table';
import { primaryButtonClass, secondaryButtonClass, smallButtonClass } from 'components/general/button/button-class';

type Payout = Api.AdminPayoutResponse;

type Props = {
  payouts: Payout[];
  onPay: (payout: Payout) => void;
  onUndo: (payout: Payout) => void;
};

const FILTERS = {
  due: (payout: Payout) => payout.due,
  upcoming: (payout: Payout) => !payout.due && !payout.paidAt,
  paid: (payout: Payout) => Boolean(payout.paidAt),
};
type Filter = keyof typeof FILTERS;

const PayoutsTable = ({ payouts, onPay, onUndo }: Props) => {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('due');
  const bank = (payout: Payout) => [payout.bankName, payout.swift].filter(Boolean).join(' · ');

  const column = createColumns<Payout>();
  const columns = column.columns([
    column.accessor('bookingId', { id: 'id', header: t('admin.field.id') }),
    column.accessor(row => `${row.ownerName ?? ''} ${row.ownerEmail ?? ''}`, {
      id: 'owner',
      header: t('admin.payouts.owner'),
      cell: ({ row: { original } }) => (
        <>
          <span className="block font-semibold text-ink">{original.ownerName ?? '—'}</span>
          <span className="block text-sm wrap-anywhere text-muted">{original.ownerEmail}</span>
        </>
      ),
    }),
    column.accessor(row => row.productName ?? '', {
      id: 'trip',
      header: t('admin.payouts.trip'),
      cell: ({ row: { original } }) => (
        <>
          <span className="block">{original.productName}</span>
          <span className="block text-sm whitespace-nowrap text-muted">
            {`${format(parseDateOnly(original.from), 'd MMM')} – ${format(parseDateOnly(original.to), 'd MMM yyyy')}`}
          </span>
          {original.bookStatus === BookingStatus.CANCELED && (
            <span className="block text-sm text-muted">{t(original.bookStatus)}</span>
          )}
        </>
      ),
    }),
    column.accessor('amount', {
      header: t('admin.payouts.amount'),
      cell: ({ row }) => formatCurrency(row.original.amount / 100),
    }),
    column.accessor(row => row.paidAt ?? row.dueDate, {
      id: 'date',
      header: t(filter === 'paid' ? 'admin.payouts.paidOn' : 'admin.payouts.dueOn'),
      cell: ({ row: { original } }) => (
        <span className="whitespace-nowrap">
          {format(original.paidAt ? new Date(original.paidAt) : parseDateOnly(original.dueDate), 'd MMM yyyy')}
        </span>
      ),
    }),
    column.accessor(row => `${row.holderName ?? ''} ${row.iban ?? ''} ${bank(row)}`, {
      id: 'account',
      header: t('admin.payouts.account'),
      cell: ({ row: { original } }) => (original.iban ? (
        <>
          <span className="block text-ink">{original.holderName}</span>
          <span className="block text-sm whitespace-nowrap">{original.iban}</span>
          <span className="block text-sm text-muted">{bank(original)}</span>
        </>
      ) : <span className="text-sm text-muted">{t('admin.payouts.account.none')}</span>),
    }),
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('admin.payouts.actions')}</span>,
      cell: ({ row: { original } }) => (
        <div className="flex justify-end">
          {original.due && (
            <button type="button" onClick={() => onPay(original)} className={smallButtonClass}>{t('admin.payouts.pay')}</button>
          )}
          {original.paidAt && (
            <button type="button" onClick={() => onUndo(original)} className={smallButtonClass}>{t('admin.payouts.undo')}</button>
          )}
        </div>
      ),
    }),
  ]);

  const filterButton = (value: Filter) => (
    <button
      type="button"
      aria-pressed={filter === value}
      onClick={() => setFilter(value)}
      className={filter === value ? primaryButtonClass : secondaryButtonClass}
    >
      {t(`admin.payouts.filter.${value}`)}
    </button>
  );

  return (
    <DataTable
      rows={payouts.filter(FILTERS[filter])}
      columns={columns}
      sortBy="date"
      toolbar={(
        <>
          {filterButton('due')}
          {filterButton('upcoming')}
          {filterButton('paid')}
        </>
      )}
    />
  );
};

export default PayoutsTable;

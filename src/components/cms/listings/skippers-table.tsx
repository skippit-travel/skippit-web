import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/status';
import DataTable, { createColumns } from 'components/cms/table/data-table';

export type SkipperRow = { id: number; name: string; email: string; types?: string[]; status: Status };

type Props = {
  profiles: SkipperRow[];
  onStatus: (id: number, status: Status) => void;
};

const STATUS_ACTIONS = [Status.ACTIVE, Status.DRAFT, Status.PENDING];

const SkippersTable = ({ profiles, onStatus }: Props) => {
  const { t } = useI18n();
  const column = createColumns<SkipperRow>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('name', {
      header: t('admin.field.name'),
      cell: ({ row }) => (
        <Link href={`${ROUTES.ADMIN_LISTINGS_SKIPPERS}/${row.original.id}`} className="font-semibold text-ink no-underline hover:underline">
          {row.original.name}
        </Link>
      ),
    }),
    column.accessor('email', { header: t('admin.field.email') }),
    column.accessor(row => row.types?.join(', ') ?? '', { id: 'types', header: t('admin.field.types') }),
    column.accessor('status', { header: t('admin.field.status') }),
    column.display({
      id: 'actions',
      header: () => <span className="sr-only">{t('admin.skippers.setStatus')}</span>,
      cell: ({ row }) => (
        <div className="flex justify-end gap-2">
          {STATUS_ACTIONS.filter(status => status !== row.original.status).map(status => (
            <button
              key={status}
              type="button"
              onClick={() => onStatus(row.original.id, status)}
              className="h-9 cursor-pointer rounded-control border border-line bg-white px-3 font-sans text-sm font-semibold whitespace-nowrap text-ink hover:bg-tint"
            >
              {t('admin.skippers.markAs', { status })}
            </button>
          ))}
        </div>
      ),
    }),
  ]);
  return <DataTable rows={profiles} columns={columns} />;
};

export default SkippersTable;

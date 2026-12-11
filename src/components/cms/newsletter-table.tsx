import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import NewsletterDef from 'utils/shapes/general/newsletter-def';
import DataTable, { createColumns } from 'components/cms/table/data-table';

const formatTime = (time: string) => format(new Date(time), 'dd MMM yyyy, HH:mm');

const NewsletterTable = ({ data }: { data: NewsletterDef[] }) => {
  const { t } = useI18n();
  const column = createColumns<NewsletterDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('email', { header: t('admin.field.email') }),
    column.accessor(row => row.crewTypes?.toSorted().join(', ') ?? '', { id: 'crewTypes', header: t('admin.field.crewTypes') }),
    column.accessor('type', { header: t('admin.field.newsletterType') }),
    column.accessor(row => new Date(row.insertedAt), {
      id: 'insertedAt',
      header: t('admin.field.insertedAt'),
      cell: ({ row }) => formatTime(row.original.insertedAt),
    }),
    column.accessor(row => row.confirmedAt && new Date(row.confirmedAt), {
      id: 'confirmedAt',
      header: t('admin.field.confirmedAt'),
      cell: ({ row }) => row.original.confirmedAt && formatTime(row.original.confirmedAt),
    }),
  ]);
  return <DataTable rows={data} columns={columns} />;
};

export default NewsletterTable;

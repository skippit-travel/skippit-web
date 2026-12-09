import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import NewsletterDef from 'utils/shapes/general/newsletter-def';
import DataTable, { createColumns } from 'components/cms/table/data-table';

const NewsletterTable = ({ data }: { data: NewsletterDef[] }) => {
  const { t } = useI18n();
  const column = createColumns<NewsletterDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('email', { header: t('admin.field.email') }),
    column.accessor(row => row.accountTypes?.toSorted().join(', ') ?? '', { id: 'accountTypes', header: t('admin.field.accountTypes') }),
    column.accessor('type', { header: t('admin.field.newsletterType') }),
    column.accessor(row => new Date(row.insertedAt), {
      id: 'insertedAt',
      header: t('admin.field.insertedAt'),
      cell: ({ row }) => format(new Date(row.original.insertedAt), 'dd MMM yyyy, HH:mm'),
    }),
  ]);
  return <DataTable rows={data} columns={columns} />;
};

export default NewsletterTable;

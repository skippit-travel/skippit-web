import { format } from 'utils/date';
import { GridColDef } from '@mui/x-data-grid';
import DataTable from 'components/cms/table/data-table';
import NewsletterDef from 'utils/shapes/general/newsletter-def';

const columns: GridColDef<NewsletterDef>[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'email', headerName: 'Email', flex: 1 },
  { field: 'accountTypes', headerName: 'Account Types', width: 300, valueGetter: (value: string[] | undefined) => value?.toSorted().join(', ') },
  { field: 'type', headerName: 'Newsletter Type', width: 300 },
  { field: 'insertedAt', headerName: 'Inserted at', width: 300, valueFormatter: (value: string) => format(new Date(value), 'dd MMM yyyy, HH:mm') },
];

const NewsletterTable = ({ data }: { data: NewsletterDef[] }) => <DataTable rows={data} columns={columns} />;

export default NewsletterTable;

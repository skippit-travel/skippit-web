import Link from 'next/link';
import Button from '@mui/material/Button';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/status';
import { GridColDef } from '@mui/x-data-grid';
import DataTable from 'components/cms/table/data-table';
import styles from 'components/cms/listings/skippers-table.module.scss';

export type SkipperRow = { id: number; name: string; email: string; types?: string[]; status: Status };

type Props = {
  profiles: SkipperRow[];
  onStatus: (id: number, status: Status) => void;
};

const STATUS_ACTIONS = [Status.ACTIVE, Status.DRAFT, Status.PENDING];

const SkippersTable = ({ profiles, onStatus }: Props) => {
  const columns: GridColDef<SkipperRow>[] = [
    {
      field: 'id',
      headerName: 'ID',
      width: 70,
      renderCell: ({ row }) => (
        <Link href={`${ROUTES.ADMIN_LISTINGS_SKIPPERS}/${row.id}`} className={styles.id}>
          {row.id}
        </Link>
      ),
    },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'types', headerName: 'Types', width: 300, valueGetter: (value: string[] | undefined) => value?.join(', ') },
    { field: 'status', headerName: 'Status', width: 150 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 300,
      sortable: false,
      renderCell: ({ row }) => (
        <div className={styles.actions}>
          {STATUS_ACTIONS.filter(status => status !== row.status).map(status => (
            <Button key={status} type="button" color="primary" variant="contained" onClick={() => onStatus(row.id, status)}>
              {status}
            </Button>
          ))}
        </div>
      ),
    },
  ];

  return <DataTable rows={profiles} columns={columns} />;
};

export default SkippersTable;

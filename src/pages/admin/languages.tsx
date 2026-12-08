import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import { paths } from 'actions/paths';
import { GridColDef } from '@mui/x-data-grid';
import LayoutCms from 'components/layout/cms/LayoutCms';
import statusColumn from 'components/cms/table/status-column';
import BatchEditTable from 'components/cms/table/BatchEditTable';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'code', headerName: 'Code', flex: 1, editable: true },
  { field: 'description', headerName: 'Description', flex: 1, editable: true },
  { field: 'iso', headerName: 'ISO', flex: 1, editable: true },
  statusColumn,
];

const LanguagesPage = () => (
  <LayoutCms>
    <BatchEditTable
      path={paths.adminLanguages}
      columns={columns}
      newRow={{ status: 'ACTIVE', code: '', iso: '', descr: '', label: '', description: '' }}
    />
  </LayoutCms>
);

export default withAuth(LanguagesPage, [Permission.ADMIN]);

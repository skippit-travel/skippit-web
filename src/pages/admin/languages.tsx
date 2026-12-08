import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import { GridColDef } from '@mui/x-data-grid';
import LayoutCms from 'components/layout/cms/layout-cms';
import statusColumn from 'components/cms/table/status-column';
import BatchEditTable from 'components/cms/table/batch-edit-table';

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

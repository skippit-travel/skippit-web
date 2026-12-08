import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import { paths } from 'actions/paths';
import { GridColDef } from '@mui/x-data-grid';
import LayoutCms from 'components/layout/cms/LayoutCms';
import statusColumn from 'components/cms/table/status-column';
import BatchEditTable from 'components/cms/table/BatchEditTable';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 50 },
  { field: 'code', headerName: 'Code', flex: 1, editable: true },
  statusColumn,
];

const AreaGroupsPage = () => (
  <LayoutCms>
    <BatchEditTable path={paths.adminAreaGroups} columns={columns} newRow={{ status: 'ACTIVE' }} />
  </LayoutCms>
);

export default withAuth(AreaGroupsPage, [Permission.ADMIN]);

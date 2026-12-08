import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import { GridColDef } from '@mui/x-data-grid';
import LayoutCms from 'components/layout/cms/layout-cms';
import statusColumn from 'components/cms/table/status-column';
import CrudTable from 'components/cms/table/crud-table';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'title', headerName: 'Title', flex: 1, editable: true },
  statusColumn,
];

const TagsPage = () => (
  <LayoutCms>
    <CrudTable path={paths.adminTags} columns={columns} emptyRow={{ status: 'ACTIVE' }} />
  </LayoutCms>
);

export default withAuth(TagsPage, [Permission.ADMIN]);

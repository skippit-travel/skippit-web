import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import { paths } from 'actions/paths';
import { GridColDef } from '@mui/x-data-grid';
import LayoutCms from 'components/layout/cms/LayoutCms';
import statusColumn from 'components/cms/table/status-column';
import BatchEditTable from 'components/cms/table/BatchEditTable';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'title', headerName: 'Title', flex: 1, editable: true },
  statusColumn,
];

const TagsPage = () => (
  <LayoutCms>
    <BatchEditTable path={paths.adminTags} columns={columns} newRow={{ status: 'ACTIVE' }} />
  </LayoutCms>
);

export default withAuth(TagsPage, [Permission.ADMIN]);

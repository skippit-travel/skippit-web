import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import { GridColDef } from '@mui/x-data-grid';
import LayoutCms from 'components/layout/cms/layout-cms';
import statusColumn from 'components/cms/table/status-column';
import CrudTable from 'components/cms/table/crud-table';
import { QualificationTypeOptions } from 'utils/vars/commons/qualification-type';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'title', headerName: 'Title', flex: 1, editable: true },
  { field: 'country', headerName: 'Country', width: 150, editable: true },
  { field: 'type', headerName: 'Type', width: 150, editable: true, type: 'singleSelect', valueOptions: QualificationTypeOptions },
  statusColumn,
];

const AdminQualificationsPage = () => (
  <LayoutCms>
    <CrudTable path={paths.adminQualifications} columns={columns} emptyRow={{ title: '', country: '' }} />
  </LayoutCms>
);

export default withAuth(AdminQualificationsPage, [Permission.ADMIN]);

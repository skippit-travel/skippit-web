import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import { GridColDef } from '@mui/x-data-grid';
import LayoutCms from 'components/layout/cms/layout-cms';
import statusColumn from 'components/cms/table/status-column';
import BatchEditTable from 'components/cms/table/batch-edit-table';

type AreaGroup = { id: number; code: string };

const AreasPage = () => {
  const { t } = useI18n();
  const { data: areaGroups = [] } = useSWR<AreaGroup[]>(paths.commonsAreaGroups);
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'code', headerName: 'Code', width: 200, editable: true },
    { field: 'keywords', headerName: 'Keywords', flex: 1, editable: true },
    { field: 'order', headerName: 'Order', width: 100, editable: true },
    { field: 'isPort', headerName: 'Is Port', width: 100, editable: true, type: 'boolean' },
    {
      field: 'areaGroup',
      headerName: 'Area Group',
      width: 200,
      editable: true,
      type: 'singleSelect',
      valueOptions: areaGroups.map(group => ({ value: group.id, label: t(group.code) })),
      valueGetter: (value: AreaGroup | null) => value?.id ?? '',
      valueSetter: (value, row) => ({ ...row, areaGroup: { id: value } }),
    },
    statusColumn,
  ];

  return (
    <LayoutCms>
      <BatchEditTable path={paths.adminAreas} columns={columns} newRow={{ isPort: false, status: 'ACTIVE' }} />
    </LayoutCms>
  );
};

export default withAuth(AreasPage, [Permission.ADMIN]);

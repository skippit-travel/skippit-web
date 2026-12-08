import { GridColDef } from '@mui/x-data-grid';
import { STATUSES } from 'utils/common-utils';

const statusColumn: GridColDef = {
  field: 'status',
  headerName: 'Status',
  width: 150,
  editable: true,
  type: 'singleSelect',
  valueOptions: STATUSES.map(status => ({ value: status.code, label: status.label })),
};

export default statusColumn;

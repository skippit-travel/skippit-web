import { GridColDef } from '@mui/x-data-grid';
import Status from 'utils/vars/commons/Status';
import { getTranslationColumn } from 'utils/helpers/admin/data-table-helpers';

export default function useCountryTableColumns(): GridColDef[] {
  return [
    { field: 'id', headerName: 'ID', width: 90 },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      type: 'singleSelect',
      editable: true,
      valueOptions: [
        { value: Status.ACTIVE, label: Status.ACTIVE },
        { value: Status.DISABLED, label: Status.DISABLED },
        { value: Status.DELETED, label: Status.DELETED },
      ],
    },
    {
      field: 'code',
      headerName: 'Code',
      width: 300,
      editable: true,
    },
    {
      field: 'iso',
      headerName: 'ISO',
      width: 120,
      type: 'string',
      editable: true,
    },
    {
      ...getTranslationColumn(),
    },
  ];
}

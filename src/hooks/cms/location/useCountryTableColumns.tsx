import Status from 'utils/vars/commons/Status';
import TranslationDef from 'utils/shapes/general/TranslationDef';
import { GridColDef, GridRenderEditCellParams } from '@mui/x-data-grid';
import TranslationEditComponent from 'components/cms/table/TranslationEditComponent';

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
        { value: Status.DELETED, label: Status.DELETED }
      ],
    },
    {
      field: 'iso',
      headerName: 'ISO',
      width: 120,
      type: 'string',
      editable: true,
    },
    {
      field: 'nameTranslations',
      headerName: 'Name',
      width: 400,
      editable: true,
      valueGetter: (value: TranslationDef, row) => value?.textEN,
      valueSetter: (value, row) => ({
        ...row,
        nameTranslations: {
          ...row.nameTranslations,
          textEN: value
            ? typeof value === 'string' ? value : value.textEN
            : ''
        }
      }),
      renderEditCell: (params: GridRenderEditCellParams) => <TranslationEditComponent {...params} field="nameTranslations" />
    }
  ];
}
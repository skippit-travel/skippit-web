import { GridColDef } from '@mui/x-data-grid';
import Status from 'utils/vars/commons/status';
import { CountryDef } from 'utils/shapes/commons/location-shapes';
import { getTranslationColumn } from 'utils/helpers/admin/data-table-helpers';

export default function useRegionTableColumns(countries: CountryDef[]): GridColDef[] {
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
      ...getTranslationColumn(),
    },
    {
      field: 'country',
      headerName: 'Country',
      width: 200,
      editable: true,
      type: 'singleSelect',
      valueOptions: countries.map(country => ({ value: country.id, label: country.name })),
      valueGetter: (value: CountryDef, row) => value?.id,
      valueSetter: (value, row) => ({ ...row, country: { id: value } }),
    },
  ];
}

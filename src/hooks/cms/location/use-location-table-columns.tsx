import { GridColDef } from '@mui/x-data-grid';
import Status from 'utils/vars/commons/status';
import { getTranslationColumn } from 'utils/helpers/admin/data-table-helpers';
import { LocationMappingDef, NssLocationDef, RegionDef } from 'utils/shapes/commons/location-shapes';

export default function useLocationTableColumns(regions: RegionDef[], nssLocations: NssLocationDef[]): GridColDef[] {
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
      field: 'region',
      headerName: 'Region',
      width: 300,
      editable: true,
      type: 'singleSelect',
      valueOptions: regions.map(region => ({ value: region.id, label: region.name })),
      valueGetter: (value: RegionDef, row) => value?.id,
      valueSetter: (value, row) => ({ ...row, region: { id: value } }),
    },
    {
      field: 'region.country.name',
      headerName: 'Country',
      width: 200,
      editable: false,
      valueGetter: (value, row) => row.region?.country?.name,
    },
    {
      field: 'nausysLocationMapping',
      headerName: 'Nausys mapping',
      width: 200,
      type: 'singleSelect',
      editable: true,
      valueOptions: [
        { value: '', label: 'Select Location' },
        ...nssLocations.map(location => ({ value: location.nausysId, label: location.name })),
      ],
      valueGetter: (value: LocationMappingDef, row) => value?.externalLocationId,
      valueSetter: (value, row) => ({
        ...row,
        nausysLocationMapping: {
          externalLocationId: value,
          source: 'NAUSYS',
        },
      }),
    },
  ];
}

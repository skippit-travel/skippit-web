import Status from 'utils/vars/commons/Status';
import TranslationDef from 'utils/shapes/general/TranslationDef';
import { GridColDef, GridRenderEditCellParams } from '@mui/x-data-grid';
import TranslationEditComponent from 'components/cms/table/TranslationEditComponent';
import { LocationMappingDef, NssLocationDef, RegionDef } from 'utils/shapes/commons/LocationShapes';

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
        { value: Status.DELETED, label: Status.DELETED }
      ],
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
        ...nssLocations.map(location => ({ value: location.nausysId, label: location.name }))
      ],
      valueGetter: (value: LocationMappingDef, row) => value?.externalLocationId,
      valueSetter: (value, row) => ({
        ...row,
        nausysLocationMapping: {
          externalLocationId: value,
          source: "NAUSYS"
        }
      }),
    }
  ];
}
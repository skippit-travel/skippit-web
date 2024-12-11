import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import DataTable from 'components/cms/table/DataTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { useState, useEffect, useCallback } from 'react';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import TranslationEditComponent from 'components/cms/table/TranslationEditComponent';
import { LocationDef, LocationMappingDef } from 'utils/shapes/commons/LocationShapes';
import { GridColDef, GridRowModel, GridRenderEditCellParams } from '@mui/x-data-grid';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 90 },
  {
    field: 'name',
    headerName: 'Name',
    width: 400,
    editable: false,
    renderEditCell: (params: GridRenderEditCellParams) => (
      <TranslationEditComponent {...params} />
    ),
  },
  {
    field: 'region.name',
    headerName: 'Region',
    width: 300,
    editable: false,
    valueGetter: (value, row) => row.region.name,
  },
  {
    field: 'region.country.name',
    headerName: 'Country',
    width: 200,
    editable: false,
    valueGetter: (value, row) => row.region.country.name,
  }
];

function computeMutation(newRow: GridRowModel, oldRow: GridRowModel) {
  if (newRow.nausysLocationMapping.externalLocationId !== oldRow.nausysLocationMapping.externalLocationId) {
    return true;
  }
  return false;
}

const LocationsPage = () => {
  const { t } = useI18n();
  const [nssLocations, setNssLocations] = useState<{ nausysId: number, name: string }[]>([]);
  const [locations, setLocations] = useState<LocationDef[]>([]);
  const [pagination, setPagination] = useState({});

  const columnsComplete: GridColDef[] = [
    ...columns,
    {
      field: 'nausysLocationMapping',
      headerName: 'Nausys mapping',
      width: 200,
      type: 'singleSelect',
      editable: true,
      valueOptions: [{ value: '', label: 'Select Location' }, ...nssLocations.map(location => ({ value: location.nausysId, label: location.name }))],
      valueGetter: (value: LocationMappingDef, row) => value.externalLocationId,
      valueSetter: (value, row) => ({
        ...row,
        nausysLocationMapping: {
          externalLocationId: value,
          source: "NAUSYS"
        }
      }),
    }
  ];

  useEffect(() => {
    ajaxService.get(Backend.ADMIN_NAUSYS_LOCATIONS)
      .then(res => setNssLocations(res.data));
    ajaxService.get(Backend.COMMONS_LOCATIONS)
      .then(res => {
        setLocations(res.data.content);
        setPagination(res.data.page);
      });
  }, []);

  const processRowUpdate = useCallback(
    async (newRow: GridRowModel, oldRow: GridRowModel) => {
      const mutation = computeMutation(newRow, oldRow);
      if (!mutation) {
        return oldRow;
      }

      try {
        await showConfirmationModal({
          message: t('BusinessBookingsList.approve.confirm'),
          confirmLabel: t('ConfirmModal.confirm'),
          cancelLabel: t('ConfirmModal.cancel'),
        });
        await ajaxService.put(Backend.COMMONS_LOCATIONS_ID(newRow.id), { nausysLocationMapping: newRow.nausysLocationMapping });
        return newRow;
      }
      catch (error) {
        return oldRow;
      }
    }, [t]);

  return (
    <LayoutCms>
      <DataTable
        rows={locations}
        columns={columnsComplete}
        // pagination={pagination}
        processRowUpdate={processRowUpdate}
        editMode='row'
        updateData={setLocations}
        showActionsColumn
      />
    </LayoutCms>
  );
};

export default withAuth(LocationsPage, [Permission.ADMIN]);

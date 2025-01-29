import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import DataTable from 'components/cms/table/DataTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { useState, useEffect, useCallback } from 'react';
import { getEmptyLocation } from 'utils/helpers/location-helpers';
import { transformLocation } from 'utils/transform/transform-location';
import { GridColDef, GridRowModel, GridRowId } from '@mui/x-data-grid';
import useLocationTableColumns from 'hooks/cms/location/useLocationTableColumns';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import { LocationDef, NssLocationDef, RegionDef } from 'utils/shapes/commons/LocationShapes';

function computeMutation(newRow: GridRowModel, oldRow: GridRowModel) {
  if (newRow.nausysLocationMapping.externalLocationId !== oldRow.nausysLocationMapping.externalLocationId) {
    return true;
  }
  if (newRow.status !== oldRow.status) return true;
  if (newRow.code !== oldRow.code) return true;
  if (newRow.region.id !== oldRow.region.id) return true;
  const translationsMutations = Object.keys(newRow.nameTranslations).filter(
    key => newRow.nameTranslations[key] !== oldRow?.nameTranslations?.[key]
  );
  if (translationsMutations.length > 0) return true;
  return false;
}

const AdminLocationsPage = () => {
  const { t } = useI18n();
  const [nssLocations, setNssLocations] = useState<NssLocationDef[]>([]);
  const [regions, setRegions] = useState<RegionDef[]>([]);
  const [locations, setLocations] = useState<LocationDef[]>([]);
  const [pagination, setPagination] = useState({});

  const columns: GridColDef[] = useLocationTableColumns(regions, nssLocations);

  useEffect(() => {
    ajaxService.get(Backend.ADMIN_REGIONS).then(res => setRegions(res.data.content));
    ajaxService.get(Backend.ADMIN_NAUSYS_LOCATIONS).then(res => setNssLocations(res.data));
    ajaxService.get(Backend.ADMIN_LOCATIONS).then(res => {
      setLocations(res.data.content.map((location: LocationDef) => transformLocation(location)));
      setPagination(res.data.page);
    });
  }, []);

  const onDeleteRow = useCallback(
    async (id: GridRowId): Promise<void> => {
      try {
        await showConfirmationModal({
          message: t('AdminLocationsPage.delete.confirm'),
          confirmLabel: t('ConfirmModal.confirm'),
          cancelLabel: t('ConfirmModal.cancel'),
        });
        const res = await ajaxService.delete(Backend.ADMIN_LOCATIONS_ID(id));
        if (res.status === 200) {
          setLocations(state => state.filter(location => location.id !== id));
        }
      } catch (error) {
        return;
      }
    },
    [t]
  );

  const processRowUpdate = useCallback(
    async (newRow: GridRowModel, oldRow: GridRowModel) => {
      const mutation = computeMutation(newRow, oldRow);
      if (!mutation) {
        return oldRow;
      }
      try {
        await showConfirmationModal({
          message: t('AdminLocationsPage.save.confirm'),
          confirmLabel: t('ConfirmModal.confirm'),
          cancelLabel: t('ConfirmModal.cancel'),
        });
        if (newRow.isNew) {
          // This is a new row
          const { id, isNew, ...restNewRow } = newRow; // Remove temporary properties for backend submission
          const _newRow = {
            ...restNewRow,
            region: restNewRow.region.id ? restNewRow.region : null,
            nausysLocationMapping: restNewRow.nausysLocationMapping.externalLocationId ? restNewRow.nausysLocationMapping : null,
          };
          const res = await ajaxService.post(Backend.ADMIN_LOCATIONS, _newRow);
          setLocations(state => [transformLocation(res.data), ...state.filter((location: GridRowModel) => !location.isNew)]);
          return transformLocation(res.data);
        } else {
          // We are editing and existing row
          const res = await ajaxService.put(Backend.ADMIN_LOCATIONS_ID(newRow.id), newRow);
          return transformLocation(res.data);
        }
      } catch (error) {
        return oldRow;
      }
    },
    [t]
  );

  return (
    <LayoutCms>
      <DataTable
        rows={locations}
        columns={columns}
        // pagination={pagination}
        processRowUpdate={processRowUpdate}
        editMode="row"
        onDeleteRow={onDeleteRow}
        emptyRow={getEmptyLocation()}
        initialState={{
          sorting: {
            sortModel: [{ field: 'id', sort: 'asc' }],
          },
        }}
        showActionsColumn
      />
    </LayoutCms>
  );
};

export default withAuth(AdminLocationsPage, [Permission.ADMIN]);

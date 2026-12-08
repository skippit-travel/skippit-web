import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import useSWR from 'swr';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import DataTable from 'components/cms/table/DataTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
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
  const { data: nssLocations = [] } = useSWR<NssLocationDef[]>(paths.adminNausysLocations);
  const { data: regionPage } = useSWR<Page<RegionDef>>(paths.adminRegions);
  const { data, mutate } = useSWR<Page<LocationDef>>(paths.adminLocations);
  const regions = regionPage?.content ?? [];
  const locations = (data?.content ?? []).map(location => transformLocation(location));

  const columns: GridColDef[] = useLocationTableColumns(regions, nssLocations);

  const onDeleteRow = async (id: GridRowId): Promise<void> => {
    try {
      await showConfirmationModal({
        message: t('AdminLocationsPage.delete.confirm'),
      });
      await api.del(paths.adminLocation(id));
      await mutate();
    } catch (error) {
      return;
    }
  };

  const processRowUpdate = async (newRow: GridRowModel, oldRow: GridRowModel) => {
    const mutation = computeMutation(newRow, oldRow);
    if (!mutation) {
      return oldRow;
    }
    try {
      await showConfirmationModal({
        message: t('AdminLocationsPage.save.confirm'),
      });
      if (newRow.isNew) {
        const { id, isNew, ...restNewRow } = newRow;
        const _newRow = {
          ...restNewRow,
          region: restNewRow.region.id ? restNewRow.region : null,
          nausysLocationMapping: restNewRow.nausysLocationMapping.externalLocationId ? restNewRow.nausysLocationMapping : null,
        };
        const res = await api.post<LocationDef>(paths.adminLocations, _newRow);
        await mutate();
        return transformLocation(res.data);
      } else {
        const res = await api.put<LocationDef>(paths.adminLocation(newRow.id), newRow);
        await mutate();
        return transformLocation(res.data);
      }
    } catch (error) {
      return oldRow;
    }
  };

  return (
    <LayoutCms>
      <DataTable
        rows={locations}
        columns={columns}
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

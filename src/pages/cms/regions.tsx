import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import DataTable from 'components/cms/table/DataTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { useState, useEffect, useCallback } from 'react';
import { getEmptyRegion } from 'utils/helpers/location-helpers';
import { GridColDef, GridRowModel, GridRowId } from '@mui/x-data-grid';
import { CountryDef, RegionDef } from 'utils/shapes/commons/LocationShapes';
import useRegionTableColumns from 'hooks/cms/location/useRegionTableColumns';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';

function computeMutation(newRow: GridRowModel, oldRow: GridRowModel) {
  if (newRow.status !== oldRow.status) return true;
  if (newRow.code !== oldRow.code) return true;
  if (newRow.country.id !== oldRow.country.id) return true;
  const translationsMutations = Object.keys(newRow.nameTranslations).filter(
    key => newRow.nameTranslations[key] !== oldRow?.nameTranslations?.[key]
  );
  if (translationsMutations.length > 0) return true;
  return false;
}

const AdminLocationsPage = () => {
  const { t } = useI18n();
  const [countries, setCountries] = useState<CountryDef[]>([]);
  const [regions, setRegions] = useState<RegionDef[]>([]);
  const [pagination, setPagination] = useState({});

  const columns: GridColDef[] = useRegionTableColumns(countries);

  useEffect(() => {
    ajaxService
      .get(Backend.ADMIN_COUNTRIES)
      .then(res => setCountries(res.data.content.sort((a: CountryDef, b: CountryDef) => a.name.localeCompare(b.name))));
    ajaxService.get(Backend.ADMIN_REGIONS).then(res => {
      setRegions(res.data.content);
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
        const res = await ajaxService.delete(Backend.ADMIN_REGIONS_ID(id));
        if (res.status === 200) {
          setRegions(state => state.filter(location => location.id !== id));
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
            country: restNewRow.country.id ? restNewRow.country : null,
          };
          const res = await ajaxService.post(Backend.ADMIN_REGIONS, _newRow);
          setRegions(state => [res.data, ...state.filter((region: GridRowModel) => !region.isNew)]);
          return res.data;
        } else {
          // We are editing and existing row
          const res = await ajaxService.put(Backend.ADMIN_REGIONS, newRow);
          return res.data;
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
        rows={regions}
        columns={columns}
        // pagination={pagination}
        processRowUpdate={processRowUpdate}
        editMode="row"
        onDeleteRow={onDeleteRow}
        emptyRow={getEmptyRegion()}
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

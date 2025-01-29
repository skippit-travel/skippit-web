import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { ajaxService, Backend } from 'actions';
import DataTable from 'components/cms/table/DataTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { useState, useEffect, useCallback } from 'react';
import { CountryDef } from 'utils/shapes/commons/LocationShapes';
import { getEmptyCountry } from 'utils/helpers/location-helpers';
import { GridColDef, GridRowId, GridRowModel } from '@mui/x-data-grid';
import useCountryTableColumns from 'hooks/cms/location/useCountryTableColumns';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';

function computeMutation(newRow: GridRowModel, oldRow: GridRowModel) {
  if (newRow.status !== oldRow.status) return true;
  if (newRow.code !== oldRow.code) return true;
  if (newRow.iso !== oldRow.iso) return true;
  const translationsMutations = Object.keys(newRow.nameTranslations).filter(
    key => newRow.nameTranslations[key] !== oldRow?.nameTranslations?.[key]
  );
  if (translationsMutations.length > 0) return true;
  return false;
}

const AdminLocationsPage = () => {
  const { t } = useI18n();
  const [countries, setCountries] = useState<CountryDef[]>([]);
  const [pagination, setPagination] = useState({});

  const columns: GridColDef[] = useCountryTableColumns();

  useEffect(() => {
    ajaxService.get(Backend.ADMIN_COUNTRIES).then(res => {
      setCountries(res.data.content);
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
        const res = await ajaxService.delete(Backend.ADMIN_COUNTRIES_ID(id));
        if (res.status === 200) {
          setCountries(state => state.filter(location => location.id !== id));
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
          const res = await ajaxService.post(Backend.ADMIN_COUNTRIES, restNewRow);
          setCountries(state => [res.data, ...state.filter((country: GridRowModel) => !country.isNew)]);
          return res.data;
        } else {
          // We are editing and existing row
          const res = await ajaxService.put(Backend.ADMIN_COUNTRIES, newRow);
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
        rows={countries}
        columns={columns}
        // pagination={pagination}
        processRowUpdate={processRowUpdate}
        editMode="row"
        onDeleteRow={onDeleteRow}
        emptyRow={getEmptyCountry()}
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

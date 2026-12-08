import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import useSWR from 'swr';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import DataTable from 'components/cms/table/DataTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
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

const AdminCountriesPage = () => {
  const { t } = useI18n();
  const { data, mutate } = useSWR<Page<CountryDef>>(paths.adminCountries);

  const columns: GridColDef[] = useCountryTableColumns();

  const onDeleteRow = async (id: GridRowId): Promise<void> => {
    try {
      await showConfirmationModal({
        message: t('AdminLocationsPage.delete.confirm'),
      });
      await api.del(paths.adminCountry(id));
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
        const res = await api.post<CountryDef>(paths.adminCountries, restNewRow);
        await mutate();
        return res.data;
      } else {
        const res = await api.put<CountryDef>(paths.adminCountries, newRow);
        await mutate();
        return res.data;
      }
    } catch (error) {
      return oldRow;
    }
  };

  return (
    <LayoutCms>
      <DataTable
        rows={data?.content ?? []}
        columns={columns}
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

export default withAuth(AdminCountriesPage, [Permission.ADMIN]);

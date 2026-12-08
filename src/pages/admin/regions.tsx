import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import useSWR from 'swr';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import DataTable from 'components/cms/table/DataTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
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

const AdminRegionsPage = () => {
  const { t } = useI18n();
  const { data: countryPage } = useSWR<Page<CountryDef>>(paths.adminCountries);
  const { data, mutate } = useSWR<Page<RegionDef>>(paths.adminRegions);
  const countries = (countryPage?.content ?? []).toSorted((a, b) => a.name.localeCompare(b.name));

  const columns: GridColDef[] = useRegionTableColumns(countries);

  const onDeleteRow = async (id: GridRowId): Promise<void> => {
    try {
      await showConfirmationModal({
        message: t('AdminLocationsPage.delete.confirm'),
      });
      await api.del(paths.adminRegion(id));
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
          country: restNewRow.country.id ? restNewRow.country : null,
        };
        const res = await api.post<RegionDef>(paths.adminRegions, _newRow);
        await mutate();
        return res.data;
      } else {
        const res = await api.put<RegionDef>(paths.adminRegions, newRow);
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

export default withAuth(AdminRegionsPage, [Permission.ADMIN]);

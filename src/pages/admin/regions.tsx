import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useSWR from 'swr';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import CrudTable from 'components/cms/table/crud-table';
import LayoutCms from 'components/layout/cms/layout-cms';
import { CountryDef, RegionDef } from 'utils/shapes/commons/location-shapes';
import { getEmptyRegion, translationsChanged } from 'utils/helpers/location-helpers';
import useRegionTableColumns from 'hooks/cms/location/use-region-table-columns';

const isChanged = (newRow: RegionDef, oldRow: RegionDef) =>
  newRow.status !== oldRow.status ||
  newRow.code !== oldRow.code ||
  newRow.country.id !== oldRow.country.id ||
  translationsChanged(newRow.nameTranslations, oldRow.nameTranslations);

const AdminRegionsPage = () => {
  const { data: countryPage } = useSWR<Page<CountryDef>>(paths.adminCountries);
  const { data, mutate } = useSWR<Page<RegionDef>>(paths.adminRegions);
  const countries = (countryPage?.content ?? []).toSorted((a, b) => a.name.localeCompare(b.name));
  const columns = useRegionTableColumns(countries);

  return (
    <LayoutCms>
      <CrudTable
        rows={data?.content ?? []}
        columns={columns}
        emptyRow={getEmptyRegion()}
        isChanged={isChanged}
        create={row =>
          api.post<RegionDef>(paths.adminRegions, { ...row, country: row.country.id ? row.country : null }).then(res => res.data)
        }
        update={row => api.put<RegionDef>(paths.adminRegions, row).then(res => res.data)}
        remove={id => api.del(paths.adminRegion(id))}
        onChange={mutate}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminRegionsPage, [Permission.ADMIN]);

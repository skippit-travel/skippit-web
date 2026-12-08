import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useSWR from 'swr';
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
  const { data: allCountries = [] } = useSWR<CountryDef[]>(paths.adminCountries);
  const countries = allCountries.toSorted((a, b) => a.name.localeCompare(b.name));
  const columns = useRegionTableColumns(countries);

  return (
    <LayoutCms>
      <CrudTable
        path={paths.adminRegions}
        columns={columns}
        emptyRow={getEmptyRegion()}
        isChanged={isChanged}
        toBody={row => ({ ...row, country: row.country.id ? row.country : null })}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminRegionsPage, [Permission.ADMIN]);

import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import CrudTable from 'components/cms/table/crud-table';
import LayoutCms from 'components/layout/cms/layout-cms';
import { CountryDef } from 'utils/shapes/commons/location-shapes';
import { getEmptyCountry, translationsChanged } from 'utils/helpers/location-helpers';
import useCountryTableColumns from 'hooks/cms/location/use-country-table-columns';

const isChanged = (newRow: CountryDef, oldRow: CountryDef) =>
  newRow.status !== oldRow.status ||
  newRow.code !== oldRow.code ||
  newRow.iso !== oldRow.iso ||
  translationsChanged(newRow.nameTranslations, oldRow.nameTranslations);

const AdminCountriesPage = () => {
  const columns = useCountryTableColumns();

  return (
    <LayoutCms>
      <CrudTable
        path={paths.adminCountries}
        columns={columns}
        emptyRow={getEmptyCountry()}
        isChanged={isChanged}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminCountriesPage, [Permission.ADMIN]);

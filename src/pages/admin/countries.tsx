import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import useSWR from 'swr';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import CrudTable from 'components/cms/table/CrudTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { CountryDef } from 'utils/shapes/commons/LocationShapes';
import { getEmptyCountry, translationsChanged } from 'utils/helpers/location-helpers';
import useCountryTableColumns from 'hooks/cms/location/useCountryTableColumns';

const isChanged = (newRow: CountryDef, oldRow: CountryDef) =>
  newRow.status !== oldRow.status ||
  newRow.code !== oldRow.code ||
  newRow.iso !== oldRow.iso ||
  translationsChanged(newRow.nameTranslations, oldRow.nameTranslations);

const AdminCountriesPage = () => {
  const { data, mutate } = useSWR<Page<CountryDef>>(paths.adminCountries);
  const columns = useCountryTableColumns();

  return (
    <LayoutCms>
      <CrudTable
        rows={data?.content ?? []}
        columns={columns}
        emptyRow={getEmptyCountry()}
        isChanged={isChanged}
        create={row => api.post<CountryDef>(paths.adminCountries, row).then(res => res.data)}
        update={row => api.put<CountryDef>(paths.adminCountries, row).then(res => res.data)}
        remove={id => api.del(paths.adminCountry(id))}
        onChange={mutate}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminCountriesPage, [Permission.ADMIN]);

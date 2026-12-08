import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useSWR from 'swr';
import { paths } from 'actions/paths';
import CrudTable from 'components/cms/table/crud-table';
import LayoutCms from 'components/layout/cms/layout-cms';
import { transformLocation } from 'utils/transform/transform-location';
import { LocationDef, NssLocationDef, RegionDef } from 'utils/shapes/commons/location-shapes';
import { getEmptyLocation, translationsChanged } from 'utils/helpers/location-helpers';
import useLocationTableColumns from 'hooks/cms/location/use-location-table-columns';

const isChanged = (newRow: LocationDef, oldRow: LocationDef) =>
  newRow.nausysLocationMapping.externalLocationId !== oldRow.nausysLocationMapping.externalLocationId ||
  newRow.status !== oldRow.status ||
  newRow.code !== oldRow.code ||
  newRow.region.id !== oldRow.region.id ||
  translationsChanged(newRow.nameTranslations, oldRow.nameTranslations);

const AdminLocationsPage = () => {
  const { data: nssLocations = [] } = useSWR<NssLocationDef[]>(paths.adminNausysLocations);
  const { data: regions = [] } = useSWR<RegionDef[]>(paths.adminRegions);
  const columns = useLocationTableColumns(regions, nssLocations);

  return (
    <LayoutCms>
      <CrudTable
        path={paths.adminLocations}
        columns={columns}
        emptyRow={getEmptyLocation()}
        isChanged={isChanged}
        toRow={transformLocation}
        toBody={row => ({
          ...row,
          region: row.region.id ? row.region : null,
          nausysLocationMapping: row.nausysLocationMapping.externalLocationId ? row.nausysLocationMapping : null,
        })}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminLocationsPage, [Permission.ADMIN]);

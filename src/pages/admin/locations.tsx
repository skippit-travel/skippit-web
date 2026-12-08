import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import useSWR from 'swr';
import api, { Page } from 'actions/api';
import { paths } from 'actions/paths';
import CrudTable from 'components/cms/table/CrudTable';
import LayoutCms from 'components/layout/cms/LayoutCms';
import { transformLocation } from 'utils/transform/transform-location';
import { LocationDef, NssLocationDef, RegionDef } from 'utils/shapes/commons/LocationShapes';
import { getEmptyLocation, translationsChanged } from 'utils/helpers/location-helpers';
import useLocationTableColumns from 'hooks/cms/location/useLocationTableColumns';

const isChanged = (newRow: LocationDef, oldRow: LocationDef) =>
  newRow.nausysLocationMapping.externalLocationId !== oldRow.nausysLocationMapping.externalLocationId ||
  newRow.status !== oldRow.status ||
  newRow.code !== oldRow.code ||
  newRow.region.id !== oldRow.region.id ||
  translationsChanged(newRow.nameTranslations, oldRow.nameTranslations);

const AdminLocationsPage = () => {
  const { data: nssLocations = [] } = useSWR<NssLocationDef[]>(paths.adminNausysLocations);
  const { data: regionPage } = useSWR<Page<RegionDef>>(paths.adminRegions);
  const { data, mutate } = useSWR<Page<LocationDef>>(paths.adminLocations);
  const columns = useLocationTableColumns(regionPage?.content ?? [], nssLocations);

  return (
    <LayoutCms>
      <CrudTable
        rows={(data?.content ?? []).map(transformLocation)}
        columns={columns}
        emptyRow={getEmptyLocation()}
        isChanged={isChanged}
        create={row =>
          api
            .post<LocationDef>(paths.adminLocations, {
              ...row,
              region: row.region.id ? row.region : null,
              nausysLocationMapping: row.nausysLocationMapping.externalLocationId ? row.nausysLocationMapping : null,
            })
            .then(res => transformLocation(res.data))
        }
        update={row => api.put<LocationDef>(paths.adminLocation(row.id), row).then(res => transformLocation(res.data))}
        remove={id => api.del(paths.adminLocation(id))}
        onChange={mutate}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminLocationsPage, [Permission.ADMIN]);

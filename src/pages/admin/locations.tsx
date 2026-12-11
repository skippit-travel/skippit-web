import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import CrudTable from 'components/cms/table/crud-table';
import LayoutCms from 'components/layout/cms/layout-cms';
import StatusField from 'components/cms/table/status-field';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import TranslationFields from 'components/cms/table/translation-fields';
import { createColumns } from 'components/cms/table/data-table';
import { LocationDef, NssLocationDef, RegionDef } from 'utils/shapes/commons/location-shapes';
import { EMPTY_LOCATION, EMPTY_NAUSYS_LOCATION_MAPPING, LOCATION_STATUSES } from 'utils/helpers/location-helpers';

const NO_REGIONS: RegionDef[] = [];
const NO_NAUSYS_LOCATIONS: NssLocationDef[] = [];

const AdminLocationsPage = () => {
  const { t } = useI18n();
  const { data: nssLocations = NO_NAUSYS_LOCATIONS, isLoading: isLoadingNausys } = useSWR<NssLocationDef[]>(paths.adminNausysLocations);
  const { data: regions = NO_REGIONS } = useSWR<RegionDef[]>(paths.adminRegions);
  const nausysOptions = nssLocations.map(location => ({ value: location.nausysId, label: location.name }));
  const column = createColumns<LocationDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('status', { header: t('admin.field.status') }),
    column.accessor(row => row.code ?? '', { id: 'code', header: t('admin.field.code') }),
    column.accessor(row => row.nameTranslations?.textEN ?? '', { id: 'name', header: t('admin.field.name') }),
    column.accessor(row => row.region?.name ?? '', { id: 'region', header: t('admin.field.region') }),
    column.accessor(row => row.region?.country?.name ?? '', { id: 'country', header: t('admin.field.country') }),
    column.accessor(
      row => nausysOptions.find(option => String(option.value) === String(row.nausysLocationMapping?.externalLocationId))?.label ?? '',
      { id: 'nausys', header: t('admin.field.nausys') }
    ),
  ]);
  return (
    <LayoutCms title={t('admin.nav.locations')}>
      <CrudTable
        key={isLoadingNausys ? 'loading' : 'loaded'}
        path={paths.adminLocations}
        columns={columns}
        emptyRow={{ ...EMPTY_LOCATION, nausysLocationMapping: EMPTY_NAUSYS_LOCATION_MAPPING }}
        toBody={row => ({
          ...row,
          region: row.region?.id ? { id: row.region.id } : null,
          nausysLocationMapping: row.nausysLocationMapping?.externalLocationId
            ? { ...EMPTY_NAUSYS_LOCATION_MAPPING, ...row.nausysLocationMapping }
            : null,
        })}
        fields={(
          <>
            <StatusField statuses={LOCATION_STATUSES} />
            <TextField name="code" label={t('admin.field.code')} />
            <SelectField
              name="region.id"
              label={t('admin.field.region')}
              options={regions.map(region => ({ value: region.id, label: region.name }))}
            />
            <SelectField
              name="nausysLocationMapping.externalLocationId"
              label={t('admin.field.nausys')}
              placeholder={t('admin.field.nausys.select')}
              options={nausysOptions}
            />
            <TranslationFields />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminLocationsPage, [Permission.ADMIN]);

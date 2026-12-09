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
import { CountryDef, RegionDef } from 'utils/shapes/commons/location-shapes';
import { EMPTY_LOCATION, LOCATION_STATUSES } from 'utils/helpers/location-helpers';

const NO_COUNTRIES: CountryDef[] = [];

const AdminRegionsPage = () => {
  const { t } = useI18n();
  const { data: countries = NO_COUNTRIES } = useSWR<CountryDef[]>(paths.adminCountries);
  const countryOptions = countries
    .map(country => ({ value: country.id, label: country.name }))
    .toSorted((a, b) => a.label.localeCompare(b.label));
  const column = createColumns<RegionDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('status', { header: t('admin.field.status') }),
    column.accessor(row => row.code ?? '', { id: 'code', header: t('admin.field.code') }),
    column.accessor(row => row.nameTranslations?.textEN ?? '', { id: 'name', header: t('admin.field.name') }),
    column.accessor(row => row.country?.name ?? '', { id: 'country', header: t('admin.field.country') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.regions')}>
      <CrudTable
        path={paths.adminRegions}
        columns={columns}
        emptyRow={EMPTY_LOCATION}
        toBody={row => ({ ...row, country: row.country?.id ? { id: row.country.id } : null })}
        fields={(
          <>
            <StatusField statuses={LOCATION_STATUSES} />
            <TextField name="code" label={t('admin.field.code')} />
            <SelectField name="country.id" label={t('admin.field.country')} options={countryOptions} />
            <TranslationFields />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminRegionsPage, [Permission.ADMIN]);

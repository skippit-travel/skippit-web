import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import CrudTable from 'components/cms/table/crud-table';
import LayoutCms from 'components/layout/cms/layout-cms';
import StatusField from 'components/cms/table/status-field';
import TextField from 'components/general/fields/text-field';
import TranslationFields from 'components/cms/table/translation-fields';
import { createColumns } from 'components/cms/table/data-table';
import { CountryDef } from 'utils/shapes/commons/location-shapes';
import { EMPTY_LOCATION, LOCATION_STATUSES } from 'utils/helpers/location-helpers';

const AdminCountriesPage = () => {
  const { t } = useI18n();
  const column = createColumns<CountryDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('status', { header: t('admin.field.status') }),
    column.accessor('code', { header: t('admin.field.code') }),
    column.accessor(row => row.iso ?? '', { id: 'iso', header: t('admin.field.iso') }),
    column.accessor(row => row.nameTranslations?.textEN ?? '', { id: 'name', header: t('admin.field.name') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.countries')}>
      <CrudTable
        path={paths.adminCountries}
        columns={columns}
        emptyRow={EMPTY_LOCATION}
        fields={(
          <>
            <StatusField statuses={LOCATION_STATUSES} />
            <TextField name="code" label={t('admin.field.code')} />
            <TextField name="iso" label={t('admin.field.iso')} />
            <TranslationFields />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminCountriesPage, [Permission.ADMIN]);

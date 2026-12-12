import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import CrudTable from 'components/cms/table/crud-table';
import LayoutCms from 'components/layout/cms/layout-cms';
import StatusField from 'components/cms/table/status-field';
import TextField from 'components/general/fields/text-field';
import CheckboxField from 'components/general/fields/checkbox-field';
import TranslationFields from 'components/cms/table/translation-fields';
import { createColumns } from 'components/cms/table/data-table';
import { CountryDef } from 'utils/shapes/commons/location-shapes';
import { EMPTY_LOCATION, LOCATION_STATUSES } from 'utils/helpers/location-helpers';
import useImpactText, { isInUse } from 'hooks/cms/use-impact-text';

const AdminCountriesPage = () => {
  const { t } = useI18n();
  const impactText = useImpactText();
  const column = createColumns<CountryDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('status', { header: t('admin.field.status') }),
    column.accessor('code', { header: t('admin.field.code') }),
    column.accessor(row => row.iso ?? '', { id: 'iso', header: t('admin.field.iso') }),
    column.accessor(row => row.nameTranslations?.textEN ?? '', { id: 'name', header: t('admin.field.name') }),
    column.accessor(row => t(row.marketEnabled ? 'admin.field.market.open' : 'admin.field.market.closed'), { id: 'market', header: t('admin.field.market') }),
    column.accessor(row => impactText(row.impact), { id: 'impact', header: t('admin.field.impact') }),
    column.accessor('companies', { header: t('admin.field.companies') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.countries')}>
      <CrudTable
        path={paths.adminCountries}
        columns={columns}
        emptyRow={{ ...EMPTY_LOCATION, iso: '', marketEnabled: false }}
        toBody={({ status, iso, code, marketEnabled, nameTranslations }) => ({ status, iso, code, marketEnabled, nameTranslations })}
        saveWarning={(next, previous) => {
          const closes = (previous.marketEnabled && !next.marketEnabled) || (previous.status === Status.ACTIVE && next.status !== Status.ACTIVE);
          return closes && isInUse(previous.impact) ? t('admin.geo.close.warning', { impact: impactText(previous.impact) }) : undefined;
        }}
        fields={(
          <>
            <StatusField statuses={LOCATION_STATUSES} />
            <TextField name="iso" label={t('admin.field.iso')} required />
            <TextField name="code" label={t('admin.field.code')} />
            <CheckboxField name="marketEnabled" label={t('admin.field.market.enabled')} />
            <TranslationFields />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminCountriesPage, [Permission.ADMIN]);

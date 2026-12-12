import useSWR from 'swr';
import { useFormikContext } from 'formik';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import CrudTable from 'components/cms/table/crud-table';
import LayoutCms from 'components/layout/cms/layout-cms';
import StatusField from 'components/cms/table/status-field';
import SelectField from 'components/general/fields/select-field';
import NumberField from 'components/general/fields/number-field';
import LinesField from 'components/general/fields/lines-field';
import TranslationFields from 'components/cms/table/translation-fields';
import { createColumns } from 'components/cms/table/data-table';
import useImpactText, { isInUse } from 'hooks/cms/use-impact-text';
import { TRANSLATION_EMPTY } from 'utils/shapes/general/translation-def';
import { PLACE_STATUSES } from 'utils/helpers/location-helpers';
import type { AdminPlaceDef, CountryDef, NssLocationDef } from 'utils/shapes/commons/location-shapes';
import type * as Api from 'utils/shapes/api-types';

const NO_COUNTRIES: CountryDef[] = [];
const NO_PLACES: AdminPlaceDef[] = [];
const NO_NAUSYS_LOCATIONS: NssLocationDef[] = [];
const KINDS: Api.PlaceKind[] = ['REGION', 'DESTINATION', 'DEPARTURE_POINT'];

type Option = { value: string | number; label: string };

const NausysField = ({ options }: { options: Option[] }) => {
  const { t } = useI18n();
  const { values } = useFormikContext<Partial<AdminPlaceDef>>();
  if (values.kind !== 'DEPARTURE_POINT') return null;
  return <SelectField name="nausysLocationId" label={t('admin.field.nausys')} placeholder={t('admin.field.nausys.select')} options={options} />;
};

const toNumber = (value: unknown) => (value === '' || value === null || value === undefined ? undefined : Number(value));

const AdminPlacesPage = () => {
  const { t } = useI18n();
  const impactText = useImpactText();
  const { data: countries = NO_COUNTRIES } = useSWR<CountryDef[]>(paths.adminCountries);
  const { data: places = NO_PLACES } = useSWR<AdminPlaceDef[]>(paths.adminPlaces);
  const { data: nausysLocations = NO_NAUSYS_LOCATIONS } = useSWR<NssLocationDef[]>(paths.adminNausysLocations);
  const parentOptions = [
    ...countries.map(country => ({ value: `country:${country.id}`, label: country.nameTranslations?.textEN ?? country.name })),
    ...places
      .filter(place => place.kind !== 'DEPARTURE_POINT')
      .map(place => ({ value: place.ref, label: [place.name, ...place.ancestors].join(' · ') })),
  ];
  const nausysOptions = nausysLocations.map(location => ({ value: location.nausysId, label: location.name }));
  const nausysName = (place: AdminPlaceDef) => nausysOptions.find(option => option.value === place.nausysLocationId)?.label ?? '';
  const column = createColumns<AdminPlaceDef>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('status', { header: t('admin.field.status') }),
    column.accessor(row => t(`place.kind.${row.kind}`), { id: 'kind', header: t('admin.field.kind') }),
    column.accessor('name', { header: t('admin.field.name') }),
    column.accessor(row => row.ancestors.join(' · '), { id: 'ancestors', header: t('admin.field.parent') }),
    column.accessor(row => t(row.open ? 'admin.field.open.yes' : 'admin.field.open.no'), { id: 'open', header: t('admin.field.open') }),
    column.accessor(nausysName, { id: 'nausys', header: t('admin.field.nausys'), cell: ({ row }) => nausysName(row.original) }),
    column.accessor(row => impactText(row.impact), { id: 'impact', header: t('admin.field.impact') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.places')}>
      <CrudTable
        path={paths.adminPlaces}
        columns={columns}
        emptyRow={{ status: Status.ACTIVE, kind: 'DEPARTURE_POINT', parent: '', nameTranslations: TRANSLATION_EMPTY, aliases: [] }}
        toBody={row => ({
          status: row.status,
          kind: row.kind,
          parent: row.parent,
          nameTranslations: row.nameTranslations,
          aliases: (row.aliases ?? []).map(alias => alias.trim()).filter(Boolean),
          latitude: toNumber(row.latitude),
          longitude: toNumber(row.longitude),
          nausysLocationId: row.kind === 'DEPARTURE_POINT' ? toNumber(row.nausysLocationId) : undefined,
        })}
        saveRefusal={(next, previous) => {
          const moves = next.parent !== previous.parent || next.kind !== previous.kind;
          return moves && isInUse(previous.impact) ? t('admin.geo.move.refused', { impact: impactText(previous.impact) }) : undefined;
        }}
        saveWarning={(next, previous) => {
          const closes = previous.status === Status.ACTIVE && next.status !== Status.ACTIVE;
          return closes && isInUse(previous.impact) ? t('admin.geo.close.warning', { impact: impactText(previous.impact) }) : undefined;
        }}
        fields={(
          <>
            <StatusField statuses={PLACE_STATUSES} />
            <SelectField name="kind" label={t('admin.field.kind')} options={KINDS.map(kind => ({ value: kind, label: t(`place.kind.${kind}`) }))} />
            <SelectField name="parent" label={t('admin.field.parent')} placeholder={t('admin.field.parent.select')} options={parentOptions} />
            <TranslationFields />
            <LinesField name="aliases" label={t('admin.field.aliases')} hint={t('admin.field.aliases.hint')} />
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberField name="latitude" label={t('admin.field.latitude')} min={-90} max={90} />
              <NumberField name="longitude" label={t('admin.field.longitude')} min={-180} max={180} />
            </div>
            <NausysField options={nausysOptions} />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AdminPlacesPage, [Permission.ADMIN]);

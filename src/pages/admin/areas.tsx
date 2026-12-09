import useSWR from 'swr';
import { Check } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import LayoutCms from 'components/layout/cms/layout-cms';
import CrudTable from 'components/cms/table/crud-table';
import StatusField from 'components/cms/table/status-field';
import TextField from 'components/general/fields/text-field';
import NumberField from 'components/general/fields/number-field';
import SelectField from 'components/general/fields/select-field';
import CheckboxField from 'components/general/fields/checkbox-field';
import { createColumns } from 'components/cms/table/data-table';

type AreaGroup = { id: number; code: string };
type Area = { id: number; code: string; keywords: string; order: number; isPort: boolean; areaGroup: { id: number } | null; status: string };

const NO_GROUPS: AreaGroup[] = [];

const AreasPage = () => {
  const { t } = useI18n();
  const { data: areaGroups = NO_GROUPS } = useSWR<AreaGroup[]>(paths.commonsAreaGroups);
  const groupOptions = areaGroups.map(group => ({ value: group.id, label: t(group.code) }));
  const column = createColumns<Area>();
  const columns = column.columns([
    column.accessor('id', { header: t('admin.field.id') }),
    column.accessor('code', { header: t('admin.field.code') }),
    column.accessor('keywords', { header: t('admin.field.keywords') }),
    column.accessor('order', { header: t('admin.field.order') }),
    column.accessor('isPort', {
      header: t('admin.field.isPort'),
      cell: ({ row }) => row.original.isPort && <Check className="size-4 text-primary" aria-label={t('admin.yes')} />,
    }),
    column.accessor(row => groupOptions.find(option => option.value === row.areaGroup?.id)?.label ?? '', {
      id: 'areaGroup',
      header: t('admin.field.areaGroup'),
    }),
    column.accessor('status', { header: t('admin.field.status') }),
  ]);
  return (
    <LayoutCms title={t('admin.nav.areas')}>
      <CrudTable
        path={paths.adminAreas}
        columns={columns}
        emptyRow={{ isPort: false, status: Status.ACTIVE }}
        fields={(
          <>
            <TextField name="code" label={t('admin.field.code')} />
            <TextField name="keywords" label={t('admin.field.keywords')} />
            <NumberField name="order" label={t('admin.field.order')} />
            <SelectField name="areaGroup.id" label={t('admin.field.areaGroup')} options={groupOptions} />
            <CheckboxField name="isPort" label={t('admin.field.isPort')} />
            <StatusField />
          </>
        )}
      />
    </LayoutCms>
  );
};

export default withAuth(AreasPage, [Permission.ADMIN]);
